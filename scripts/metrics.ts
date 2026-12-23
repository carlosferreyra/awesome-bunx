// @ts-nocheck
/**
 * Collect the shared awesome-list indicators and store them in tools.json.
 *
 * Values that can't be fetched keep their previous value. The run fails only
 * when a whole source returns nothing. Needs GH_TOKEN.
 *
 * Usage:
 *   bun run scripts/metrics.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const TOOLS_JSON = resolve(import.meta.dir, '..', 'tools.json');
const DAY = 86_400_000;
const NEW_FOR = 90 * DAY;
const QUIET_AFTER = 365 * DAY;
const FIELDS = ['first_release', 'downloads', 'license', 'stars', 'contributors', 'open_prs'];
// npm also allows the short forms "owner/name" and "github:owner/name".
const GITHUB_REPO = /(?:github\.com[/:]|^github:|^(?=[\w.-]+\/[\w.-]+$))([\w.-]+)\/([\w.-]+)/;
const SPDX = /^(?!SEE LICENSE|UNLICENSED)[\w.+() -]+$/;
const REPO_QUERY = `
fragment f on Repository {
  nameWithOwner stargazerCount isArchived
  licenseInfo { spdxId }
  pullRequests(states: OPEN) { totalCount }
}`;

export function findRepo(...links: (string | undefined)[]): string | undefined {
	for (const link of links) {
		const match = GITHUB_REPO.exec(link ?? '');
		if (match && !['sponsors', 'orgs', 'users'].includes(match[1])) {
			return `${match[1]}/${match[2].replace(/\.git$/, '')}`;
		}
	}
}

export function labels(first?: string, last?: string, archived = false, now = Date.now()): string[] {
	const age = (date: string) => Math.floor(now / DAY) * DAY - Date.parse(date);
	const result: string[] = [];
	if (first && age(first) < NEW_FOR) result.push('New');
	if (last && age(last) > QUIET_AFTER) result.push('Quiet');
	if (archived) result.push('Archived');
	return result;
}

async function get(url: string, headers = {}): Promise<Response | undefined> {
	for (let attempt = 1; attempt <= 4; attempt++) {
		try {
			const response = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
			if (response.status === 429) {
				await Bun.sleep(15_000 * attempt);
				continue;
			}
			if (response.ok) return response;
			console.warn(`${url}: HTTP ${response.status}`);
		} catch (error) {
			console.warn(`${url}: ${error.message}`);
		}
		return;
	}
	console.warn(`${url}: still rate limited`);
}

/** Like Promise.all(items.map(work)), with 8 requests at a time. */
async function pool(items: string[], work: (item: string) => Promise<any>): Promise<Map<string, any>> {
	const results = new Map();
	const queue = [...items];
	await Promise.all(
		Array.from({ length: 8 }, async () => {
			for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
				results.set(item, await work(item));
			}
		}),
	);
	return results;
}

async function npm(name: string, tool: any) {
	const response = await get(`https://registry.npmjs.org/${name.replace('/', '%2F')}`);
	const info = response ? await response.json() : {};
	const metrics: any = {};
	if (info.time?.created) metrics.first_release = info.time.created.slice(0, 10);
	const license = info.versions?.[info['dist-tags']?.latest]?.license;
	if (typeof license === 'string' && SPDX.test(license)) metrics.license = license;
	const source = typeof info.repository === 'string' ? info.repository : info.repository?.url;
	return { metrics, repo: tool.repo ?? findRepo(tool.url, source, info.homepage) };
}

export async function npmDownloads(names: string[], fetcher = get): Promise<Map<string, number>> {
	const found = new Map();
	let failures = 0;
	for (const name of names) {
		// Stop during an outage instead of using up the job's time limit.
		if (failures === 3) {
			console.warn('npm downloads: giving up after 3 failures in a row');
			break;
		}
		const response = await fetcher(`https://api.npmjs.org/downloads/point/last-month/${name}`);
		failures = response ? 0 : failures + 1;
		if (response) found.set(name, (await response.json()).downloads);
	}
	return found;
}

async function github(repos: string[], headers: any): Promise<Map<string, any>> {
	const found = new Map();
	for (let start = 0; start < repos.length; start += 50) {
		const batch = repos.slice(start, start + 50);
		const parts = batch.map((repo, i) => {
			const [owner, name] = repo.split('/');
			return `r${i}: repository(owner: "${owner}", name: "${name}") { ...f }`;
		});
		const response = await fetch('https://api.github.com/graphql', {
			method: 'POST',
			headers,
			body: JSON.stringify({ query: `{ ${parts.join(' ')} } ${REPO_QUERY}` }),
		});
		if (!response.ok) throw new Error(`GitHub: HTTP ${response.status}`);
		const { data } = await response.json();
		batch.forEach((repo, i) => {
			const node = data?.[`r${i}`];
			if (!node) return console.warn(`${repo}: not found on GitHub`);
			const spdx = node.licenseInfo?.spdxId;
			found.set(repo, {
				repo: node.nameWithOwner,
				archived: node.isArchived,
				license: spdx === 'NOASSERTION' ? undefined : spdx,
				metrics: { stars: node.stargazerCount, open_prs: node.pullRequests.totalCount },
			});
		});
	}
	return found;
}

async function contributors(repo: string, headers: any): Promise<number | undefined> {
	const response = await get(
		`https://api.github.com/repos/${repo}/contributors?per_page=1&anon=1`,
		headers,
	);
	if (!response || response.status === 204) return;
	const last = /[?&]page=(\d+)[^>]*>; rel="last"/.exec(response.headers.get('link') ?? '');
	return last ? Number(last[1]) : (await response.json()).length;
}

async function main(): Promise<void> {
	const data = JSON.parse(readFileSync(TOOLS_JSON, 'utf8'));
	const tools: Record<string, any> = Object.fromEntries(
		data.categories
			.flatMap((category: any) => Object.entries(category.tools))
			.filter(([, tool]: any) => tool.npm !== false),
	);
	const names = Object.keys(tools);
	const headers = { Authorization: `Bearer ${process.env.GH_TOKEN}`, 'User-Agent': 'awesome-list-metrics' };

	const [registry, downloads] = await Promise.all([
		pool(names, (name) => npm(name, tools[name])),
		npmDownloads(names),
	]);
	const repos = [...new Set([...registry.values()].map(({ repo }) => repo).filter(Boolean))].sort();
	const hosted = await github(repos, headers);
	const people = await pool([...hosted.keys()], (repo) => contributors(repo, headers));

	const used = names.map((name) => hosted.get(registry.get(name).repo)?.repo);
	for (const name of names) {
		const { metrics: found, repo } = registry.get(name);
		const source = hosted.get(repo);
		const old = tools[name].metrics ?? {};
		const fresh = {
			...old,
			...(source?.license && { license: source.license }),
			...found,
			...source?.metrics,
			downloads: downloads.get(name) ?? old.downloads,
			contributors: people.get(repo) ?? old.contributors,
		};
		const metrics: any = {};
		for (const field of FIELDS) if (fresh[field] !== undefined) metrics[field] = fresh[field];
		if (source ? used.filter((other) => other === source.repo).length > 1 : old.shared_repo) {
			metrics.shared_repo = true;
		}
		const archived = source?.archived ?? old.labels?.includes('Archived');
		metrics.labels = labels(metrics.first_release, tools[name].last_release, archived);
		tools[name].metrics = metrics;
	}

	writeFileSync(TOOLS_JSON, JSON.stringify(data, null, 2) + '\n');
	const sources = {
		'npm': [...registry.values()].filter(({ metrics }) => metrics.first_release).length,
		'npm downloads': downloads.size,
		'GitHub': hosted.size,
		'GitHub contributors': [...people.values()].filter((count) => count !== undefined).length,
	};
	for (const [source, count] of Object.entries(sources)) console.log(`${source}: ${count} results`);
	if (Object.values(sources).includes(0)) process.exitCode = 1;
}

if (import.meta.main) await main();
