/**
 * Write a compact Actions summary from step outcomes and existing reports.
 *
 * Usage:
 *   bun run scripts/actions_summary.ts <catalog|installs|sync>
 */
import { appendFileSync, existsSync, readFileSync } from 'node:fs';

const CHECKS: Record<string, [string, string][]> = {
	catalog: [['Catalog', 'CATALOG_STATUS'], ['Regression tests', 'TESTS_STATUS'],
		['README freshness', 'README_STATUS']],
	installs: [['Catalog', 'CATALOG_STATUS'], ['Install validation', 'INSTALLS_STATUS']],
	sync: [['Catalog before sync', 'BEFORE_STATUS'], ['Registry fetch', 'METADATA_STATUS'],
		['Catalog after sync', 'AFTER_STATUS'], ['README', 'README_STATUS'],
		['Publish', 'PUBLISH_STATUS']],
};

const env = process.env;
const kind = process.argv[2] ?? '';
const checks = Object.hasOwn(CHECKS, kind) ? CHECKS[kind] : undefined;
if (!checks) {
	console.error(`Unknown summary kind: ${kind || '(missing)'}; expected catalog, installs, or sync`);
	process.exit(1);
}
const summaryPath = env.GITHUB_STEP_SUMMARY;
if (summaryPath === undefined) {
	console.error('GITHUB_STEP_SUMMARY is not set');
	process.exit(1);
}

const isObject = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/** Number of entries in a tools collection (object or array), or undefined when it has none. */
function size(value: unknown): number | undefined {
	if (Array.isArray(value) || typeof value === 'string') return value.length;
	if (isObject(value)) return Object.keys(value).length;
	return undefined;
}

function catalogCounts(text: string): { tools: number; categories: number } | undefined {
	let data: unknown;
	try {
		data = JSON.parse(text);
	} catch {
		return undefined;
	}
	if (!isObject(data) || !Array.isArray(data.categories)) return undefined;
	let tools = 0;
	for (const category of data.categories) {
		const count = isObject(category) ? size(category.tools) : undefined;
		if (count === undefined) return undefined;
		tools += count;
	}
	return { tools, categories: data.categories.length };
}

function failureDetails(text: string): string[] | undefined {
	let failures: unknown;
	try {
		failures = JSON.parse(text);
	} catch {
		return undefined;
	}
	if (!Array.isArray(failures)) return undefined;
	const details: string[] = [];
	for (const item of failures) {
		if (!isObject(item) || !('package' in item) || !('reason' in item)) return undefined;
		details.push(`- \`${item.package}\`: ${item.reason}`);
	}
	return details;
}

const jobStatus = env.JOB_STATUS ?? 'unknown';
const title = kind.charAt(0).toUpperCase() + kind.slice(1).toLowerCase();
const lines = [`## ${title}: ${jobStatus}`, ''];

if (existsSync('tools.json')) {
	const counts = catalogCounts(readFileSync('tools.json', 'utf8'));
	lines.push(counts
		? `Catalog: **${counts.tools} tools**, **${counts.categories} categories**.`
		: 'Catalog counts unavailable; see the validation log.', '');
}
lines.push('| Check | Result |', '|:--|:--|');
for (const [label, key] of checks) lines.push(`| ${label} | ${env[key] || 'not run'} |`);

if (kind === 'installs' && existsSync('install.log')) {
	// Decoding as UTF-8 replaces invalid bytes, matching a lenient log read.
	const log = readFileSync('install.log', 'utf8');
	const result = /Results: (\d+) passed, (\d+) failed/.exec(log);
	const noTools = log.includes('No new tools');
	if (noTools) lines.push('', 'No new tools selected; no installation checks were performed.');
	lines.push('', result ? `Installs: **${result[1]} passed**, **${result[2]} failed**.`
		: noTools ? 'No new tools selected.'
		: 'Install validation did not produce a final count; see the job log.');
	if (existsSync('output.log')) {
		const details = failureDetails(readFileSync('output.log', 'utf8'));
		lines.push('', ...(details ? ['Failures:', ...details]
			: ['Failure report is incomplete or malformed; see the job log and artifact.']));
	}
}
if (kind === 'sync') {
	const published: Record<string, string> = {
		true: 'Published updated metadata and README.',
		false: 'No changes to publish.',
	};
	const changed = env.PUBLISHED_CHANGES ?? '';
	lines.push('', Object.hasOwn(published, changed) ? published[changed] : 'No update was published.');
}
if (jobStatus === 'failure') lines.push('', 'See the job logs and failure artifact for details.');

appendFileSync(summaryPath, lines.join('\n') + '\n');
