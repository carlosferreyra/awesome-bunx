// Exercise failed tool probes without installing or executing catalog packages.
import { afterEach, expect, test } from 'bun:test';
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { delimiter, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const script = resolve(import.meta.dir, '../scripts/test_clients.ts');
const runner = process.execPath;
const directories: string[] = [];

afterEach(() => {
	for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true });
});

function executable(path: string, body: string) {
	writeFileSync(path, '#!/bin/sh\n' + body);
	chmodSync(path, 0o755);
}

function probe(behavior: string, pkg = 'fixture') {
	const root = mkdtempSync(join(tmpdir(), 'bunx-probe-'));
	directories.push(root);
	executable(join(root, 'bun'),
		'if [ "$1" = "--version" ]; then echo fixture; exit 0; fi\necho "HTTP 403 Forbidden" >&2\nexit 1\n');
	executable(join(root, 'bunx'), behavior);
	const report = join(root, 'report.json');
	const result = Bun.spawnSync([runner, 'run', script, '--tools',
		JSON.stringify([{ package: pkg, execs: [pkg] }]), '--output', report], {
		cwd: root, env: { ...process.env, PATH: root + delimiter + process.env.PATH },
	});
	return {
		code: result.exitCode,
		output: result.stdout.toString() + result.stderr.toString(),
		stderr: result.stderr.toString(),
		report: existsSync(report) ? JSON.parse(readFileSync(report, 'utf8')) : [],
	};
}

test('permission denied is a failure with original diagnostics', () => {
	const { code, output, stderr, report } = probe('echo "HTTP 403 Forbidden" >&2\nexit 1\n');
	expect(code, output).toBe(1);
	expect(report[0].details).toContain('403 Forbidden');
	expect(stderr).toContain('403 Forbidden');
	expect(report[0].success).toBe(false);
});

test('nonzero usage output is not a success', () => {
	const { code, report } = probe('echo "Usage: fixture"\nexit 1\n');
	expect(code).toBe(1);
	expect(report[0].details).toContain('Usage: fixture');
});

test.each([['sass', '--version'], ['sst', 'version']])('%s uses its successful version probe', (pkg, argument) => {
	const { code, output, report } = probe(`if [ "$4" = "${argument}" ]; then echo version; exit 0; fi\nexit 64\n`, pkg);
	expect(code, output).toBe(0);
	expect(report).toEqual([]);
});

test('failed version probe is still a failure', () => {
	const { code, report } = probe('echo "version probe failed" >&2\nexit 1\n', 'sass');
	expect(code).toBe(1);
	expect(report[0].success).toBe(false);
	expect(report[0].details).toContain('version probe failed');
});

test('cross-env style no-argument fallback still works', () => {
	const { code, output, report } = probe(
		'case "$*" in *--help*) echo "spawn --help ENOENT" >&2; exit 1;; esac\nexit 0\n');
	expect(code, output).toBe(0);
	expect(report).toEqual([]);
});
