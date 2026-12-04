// Check that failure summaries remain useful even when reports are incomplete.
import { afterEach, expect, test } from 'bun:test';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const script = resolve(import.meta.dir, '../scripts/actions_summary.ts');
const directories: string[] = [];

afterEach(() => {
	for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true });
});

function summarize(kind: string, files: Record<string, string>, env: Record<string, string>): string {
	const directory = mkdtempSync(join(tmpdir(), 'bunx-summary-'));
	directories.push(directory);
	for (const [name, text] of Object.entries(files)) writeFileSync(join(directory, name), text);
	const summary = join(directory, 'summary.md');
	const result = Bun.spawnSync([process.execPath, 'run', script, kind], {
		cwd: directory, env: { ...process.env, GITHUB_STEP_SUMMARY: summary, ...env },
	});
	expect(result.exitCode, result.stderr.toString()).toBe(0);
	return readFileSync(summary, 'utf8');
}

test('catalog failure does not claim unrun checks passed', () => {
	const text = summarize('catalog', { 'tools.json': '{' },
		{ JOB_STATUS: 'failure', CATALOG_STATUS: 'failure' });
	expect(text).toContain('| Catalog | failure |');
	expect(text).toContain('| Regression tests | not run |');
	expect(text).toContain('counts unavailable');
});

test('partial install log is not a success', () => {
	const text = summarize('installs', { 'install.log': 'Testing 3 tool(s)...' },
		{ JOB_STATUS: 'failure', INSTALLS_STATUS: 'failure' });
	expect(text).toContain('did not produce a final count');
	expect(text).toContain('| Install validation | failure |');
});

test.each(['{', '{}', '[{}]', '[null]'])('malformed failure report %p does not hide original failure', (report) => {
	const text = summarize('installs', { 'output.log': report, 'install.log': 'Results: 2 passed, 1 failed' },
		{ JOB_STATUS: 'failure' });
	expect(text).toContain('malformed');
	expect(text).toContain('**1 failed**');
});

test('failure details are kept', () => {
	const text = summarize('installs', {
		'output.log': JSON.stringify([{ package: 'fixture', reason: 'network' }]),
		'install.log': 'Results: 0 passed, 1 failed',
	}, { JOB_STATUS: 'failure' });
	expect(text).toContain('`fixture`: network');
});

test('no added tools is explicitly reported', () => {
	const text = summarize('installs', { 'install.log': 'No new tools to test.' },
		{ JOB_STATUS: 'success', INSTALLS_STATUS: 'success' });
	expect(text).toContain('No new tools');
});
