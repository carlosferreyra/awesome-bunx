// Exercise failure propagation through the actual validation shell pipelines.
import { afterAll, expect, test } from 'bun:test';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { delimiter, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const repo = resolve(import.meta.dir, '..');
const fakes = mkdtempSync(join(tmpdir(), 'bunx-shells-'));
const bash = Bun.which('bash')!;

afterAll(() => rmSync(fakes, { recursive: true, force: true }));

for (const name of ['bun', 'bunx', 'git']) {
	writeFileSync(join(fakes, name), '#!/bin/sh\necho "fixture permission denied" >&2\nexit 17\n');
	chmodSync(join(fakes, name), 0o755);
}

function stepBody(file: string, name: string): string {
	const text = readFileSync(join(repo, '.github/workflows', file), 'utf8');
	const step = text.split(`      - name: ${name}\n`)[1].split('\n      - name:')[0];
	const command = step.split('        run: ')[1];
	if (!command.startsWith('|\n')) return command.trim();
	return command.slice(2).split('\n').map((line) => line.slice(10)).join('\n');
}

test.each([
	['ci.yml', 'Validate catalog'],
	['ci.yml', 'Test maintenance scripts'],
	['ci.yml', 'Check README freshness'],
	['validate_installs.yml', 'Test tool installations'],
])('%s "%s" keeps validation failures through log capture', (file, name) => {
	const result = Bun.spawnSync([bash, '-eo', 'pipefail', '-c', stepBody(file, name)], {
		cwd: fakes,
		env: {
			...process.env, PATH: fakes + delimiter + process.env.PATH,
			GITHUB_EVENT_NAME: 'pull_request', PR_BASE: 'fixture', MANUAL_BASE: '',
		},
	});
	const output = result.stdout.toString() + result.stderr.toString();
	expect(result.exitCode, output).toBe(17);
	expect(output).toContain('permission denied');
});

test.each([
	['success', 'success', 0],
	['failure', 'success', 1],
	['success', 'failure', 1],
	['cancelled', 'success', 1],
	['success', 'skipped', 1],
])('required merge gate with catalog %s and installs %s', (catalog, installs, exit) => {
	const result = Bun.spawnSync([bash, '-eo', 'pipefail', '-c',
		stepBody('ci.yml', 'Require both validation jobs to pass')], {
		env: { ...process.env, CATALOG_RESULT: catalog, INSTALLS_RESULT: installs },
	});
	expect(result.exitCode).toBe(exit);
});
