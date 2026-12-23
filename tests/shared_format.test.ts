// Every awesome list must render the shared test case to the same table.
import { afterAll, expect, test } from 'bun:test';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import { findRepo, labels, npmDownloads } from '../scripts/metrics.ts';

const repo = resolve(import.meta.dir, '..');
const shared = join(repo, 'tests/shared');
const root = mkdtempSync(join(tmpdir(), 'bunx-shared-'));
afterAll(() => rmSync(root, { recursive: true, force: true }));

test('table matches the other lists', () => {
	for (const path of ['scripts', 'template', 'bunfig.toml']) {
		cpSync(join(repo, path), join(root, path), { recursive: true });
	}
	cpSync(join(shared, 'fixture.json'), join(root, 'tools.json'));
	const result = Bun.spawnSync(['bun', 'run', 'scripts/readme.ts'], { cwd: root });
	expect(result.exitCode, result.stderr.toString()).toBe(0);
	expect(readFileSync(join(root, 'README.md'), 'utf8')).toContain(
		readFileSync(join(shared, 'fixture.md'), 'utf8'),
	);
});

test('catalog follows the shared schema', () => {
	// `bun test` doesn't auto-install packages, but `bun run` does.
	const script = join(root, 'schema.ts');
	writeFileSync(script, `import Ajv from 'ajv/dist/2020.js';
		const [schema, catalog] = await Promise.all(process.argv.slice(2).map((path) => Bun.file(path).json()));
		const validate = new Ajv().compile(schema);
		if (!validate(catalog)) throw new Error(JSON.stringify(validate.errors));`);
	const result = Bun.spawnSync(
		['bun', 'run', script, join(shared, 'tools.schema.json'), join(repo, 'tools.json')],
		{ cwd: repo },
	);
	expect(result.exitCode, result.stderr.toString()).toBe(0);
});

test('labels change after their limits', () => {
	const now = Date.parse('2026-12-23T18:00:00Z');
	expect(labels('2026-09-25', '2026-12-01', false, now)).toEqual(['New']);
	expect(labels('2026-09-24', '2025-12-23', false, now)).toEqual([]);
	expect(labels('2020-01-01', '2025-12-22', true, now)).toEqual(['Quiet', 'Archived']);
	expect(labels(undefined, undefined, false, now)).toEqual([]);
});

test('repository comes from any GitHub link except sponsor links', () => {
	expect(findRepo('https://github.com/sponsors/someone', 'git+https://github.com/owner/tool.git')).toBe('owner/tool');
	expect(findRepo('git+ssh://git@github.com/owner/tool.js.git')).toBe('owner/tool.js');
	expect(findRepo('github:owner/tool')).toBe('owner/tool');
	expect(findRepo('https://example.com', 'owner/tool')).toBe('owner/tool');
	expect(findRepo('https://gitlab.com/owner/tool', undefined)).toBeUndefined();
});

test('a download outage stops early', async () => {
	let calls = 0;
	const names = Array.from({ length: 9 }, (_, i) => String(i));
	expect((await npmDownloads(names, async () => void calls++)).size).toBe(0);
	expect(calls).toBe(3);
});
