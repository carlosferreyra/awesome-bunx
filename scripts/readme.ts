// @ts-nocheck
/**
 * Render README.md from tools.json using the Nunjucks template
 * at template/README.md.j2.
 *
 * Dependencies are auto-installed by Bun on first run — see
 * https://bun.com/docs/runtime/auto-install.
 *
 * Usage:
 *   bun run scripts/readme.ts
 *   bun run scripts/readme.ts --check
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import nunjucks from 'nunjucks';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '..');
const TOOLS_PATH = resolve(REPO_ROOT, 'tools.json');
const TEMPLATE_DIR = resolve(REPO_ROOT, 'template');
const TEMPLATE_NAME = 'README.md.j2';
const README_PATH = resolve(REPO_ROOT, 'README.md');

type Tool = {
	description: string;
	url: string;
	execs: string[];
	examples?: { cmd: string; description?: string }[];
	version?: string;
	last_release?: string;
};
type Category = {
	name: string;
	slug: string;
	tools: Record<string, Tool>;
};

function loadCategories(): Category[] {
	const raw = readFileSync(TOOLS_PATH, 'utf8');
	return (JSON.parse(raw) as { categories: Category[] }).categories;
}

function sortTools(tools: Record<string, Tool>): [string, Tool][] {
	return Object.entries(tools).sort(([a], [b]) => a.toLowerCase().localeCompare(b.toLowerCase()));
}

/** 1234 -> 1.2k, rounded down. */
function short(count: number): string {
	for (const [size, suffix] of [[1e9, 'B'], [1e6, 'M'], [1e3, 'k']] as const) {
		if (count >= size) return `${Math.floor((count * 10) / size) / 10}${suffix}`;
	}
	return String(count);
}

const cell = (lines: string[]) => lines.join('<br>') || '—';

function popularity({ metrics = {} }: any): string {
	const lines: string[] = [];
	if ('stars' in metrics) lines.push(`★ ${short(metrics.stars)}${metrics.shared_repo ? '\\*' : ''}`);
	if ('downloads' in metrics) lines.push(`↓ ${short(metrics.downloads)}`);
	return cell(lines);
}

function activity({ metrics = {} }: any): string {
	const lines: string[] = [];
	for (const [field, noun] of [['contributors', 'contributor'], ['open_prs', 'open PR']]) {
		if (!(field in metrics)) continue;
		const count = metrics[field];
		lines.push(`${short(count)} ${noun}${count === 1 ? '' : 's'}${metrics.shared_repo ? '\\*' : ''}`);
	}
	return cell(lines);
}

function labels({ metrics = {} }: any): string {
	const license = metrics.license ? [metrics.license] : [];
	return cell([...license, ...(metrics.labels ?? []).map((label: string) => `**${label}**`)]);
}

function generateReadme(): void {
	const args = process.argv.slice(2);
	if (args.some((arg) => arg !== '--check')) {
		throw new Error('Usage: bun run scripts/readme.ts [--check]');
	}
	const categories = loadCategories();

	const rendered = categories.map((cat) => ({
		...cat,
		tools: sortTools(cat.tools),
	}));

	const totalTools = rendered.reduce((acc, cat) => acc + cat.tools.length, 0);

	const env = nunjucks.configure(TEMPLATE_DIR, {
		autoescape: false,
		trimBlocks: false,
		lstripBlocks: false,
	});
	env.addFilter('escape_pipe', (s: string) => s.replace(/\|/g, '\\|'));

	env.addFilter('popularity', popularity);
	env.addFilter('activity', activity);
	env.addFilter('labels', labels);

	const content = env.render(TEMPLATE_NAME, {
		categories: rendered,
		total_tools: totalTools,
	});

	if (args.includes('--check')) {
		if (readFileSync(README_PATH, 'utf8') !== content) {
			throw new Error('README.md is stale. Run `bun run scripts/readme.ts` and commit the result.');
		}
		console.log('README.md is up to date.');
	} else {
		writeFileSync(README_PATH, content);
		console.log(`Successfully generated README at ${README_PATH}`);
	}
}

try {
	generateReadme();
} catch (err) {
	const e = err as NodeJS.ErrnoException;
	if (e.code === 'ENOENT') {
		console.error(`Error: Could not find required file: ${e.path}`);
	} else {
		console.error(`Error: ${e.message}`);
	}
	process.exit(1);
}
