import { afterEach, expect, test } from 'bun:test';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repo = resolve(import.meta.dir, '..');
const directories: string[] = [];
const workflow = readFileSync(join(repo, '.github/workflows/sync_releases.yml'), 'utf8');

afterEach(() => {
	for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true });
});

function temporary(): string {
	const directory = mkdtempSync(join(tmpdir(), 'bunx-maintenance-'));
	directories.push(directory);
	return directory;
}

function fixture(): string {
	const root = temporary();
	for (const directory of ['scripts', 'template']) mkdirSync(join(root, directory));
	for (const file of ['scripts/readme.ts', 'scripts/latest_release.ts', 'scripts/checks.ts',
		'template/README.md.j2', 'tools.json', 'bunfig.toml']) {
		writeFileSync(join(root, file), readFileSync(join(repo, file)));
	}
	return root;
}

function run(root: string, cmd: string[], env = {}) {
	const result = Bun.spawnSync(cmd, { cwd: root, env: { ...process.env, ...env } });
	return { code: result.exitCode, out: result.stdout.toString(), err: result.stderr.toString() };
}

function git(root: string, ...args: string[]): string {
	const result = run(root, ['git', ...args]);
	expect(result.code, result.err).toBe(0);
	return result.out.trim();
}

function step(name: string): string {
	const body = workflow.split(`      - name: ${name}\n`)[1].split('\n      - name:')[0];
	const command = body.split('        run: ')[1];
	if (!command.startsWith('|\n')) return command.trim();
	return command.slice(2).split('\n').map((line) => line.slice(10)).join('\n');
}

test('generation preserves the catalog, navigation, and examples; check mode never rewrites', () => {
	const root = fixture();
	expect(run(root, [process.execPath, 'run', 'scripts/readme.ts']).code).toBe(0);
	const generated = readFileSync(join(root, 'README.md'), 'utf8');
	expect(generated).toBe(readFileSync(join(repo, 'README.md'), 'utf8'));
	const { categories } = JSON.parse(readFileSync(join(root, 'tools.json'), 'utf8'));
	for (const category of categories) {
		expect(generated).toContain(`<a id="${category.slug}"></a>`);
		expect(generated).toContain(`](#${category.slug}) (${Object.keys(category.tools).length})`);
		for (const [name, tool] of Object.entries(category.tools) as [string, any][]) {
			expect(generated).toContain(`| [${name}](${tool.url}) |`);
			for (const exec of tool.execs) expect(generated).toContain('`' + exec + '`');
			for (const example of tool.examples ?? []) {
				expect(generated).toContain('```sh\n' + example.cmd + '\n```');
			}
		}
	}
	expect(run(root, [process.execPath, 'run', 'scripts/readme.ts', '--check']).code).toBe(0);
	expect(run(root, [process.execPath, 'run', 'scripts/readme.ts']).code).toBe(0);
	expect(readFileSync(join(root, 'README.md'), 'utf8')).toBe(generated);
	writeFileSync(join(root, 'README.md'), 'stale\n');
	const stale = run(root, [process.execPath, 'run', 'scripts/readme.ts', '--check']);
	expect(stale.code).toBe(1);
	expect(stale.err).toContain('README.md is stale');
	expect(readFileSync(join(root, 'README.md'), 'utf8')).toBe('stale\n');
});

test('table descriptions escape pipes and missing release dates stay empty', () => {
	const root = fixture();
	writeFileSync(join(root, 'tools.json'), JSON.stringify({ categories: [{ name: 'Fixture',
		slug: 'fixture', tools: { example: { description: 'one | two', url: 'https://example.com',
			execs: ['example'], version: '1.0.0' } } }] }));
	expect(run(root, [process.execPath, 'run', 'scripts/readme.ts']).code).toBe(0);
	expect(readFileSync(join(root, 'README.md'), 'utf8')).toContain(
		'| [example](https://example.com) | one \\| two | `example` | 1.0.0 |');
});

test('partial registry failure preserves old metadata and blocks workflow publication', async () => {
	const root = fixture();
	const server = Bun.serve({ port: 0, hostname: '127.0.0.1', fetch(request) {
		const path = decodeURIComponent(new URL(request.url).pathname);
		if (path === '/@scope/ok') return Response.json({ 'dist-tags': { latest: '2.0.0' },
			time: { '2.0.0': '2026-10-08T00:00:00Z' } });
		if (path === '/malformed') return Response.json({});
		return new Response('not found', { status: 404 });
	} });
	try {
		const tool = { description: 'Fixture', url: 'https://example.com', execs: ['fixture'],
			version: '1.0.0', last_release: '2025-01-01' };
		writeFileSync(join(root, 'tools.json'), JSON.stringify({ categories: [{ name: 'Fixture',
			slug: 'fixture', tools: { '@scope/ok': tool, missing: tool, malformed: tool,
				ignored: { ...tool, npm: false } } }] }));
		const source = readFileSync(join(root, 'scripts/latest_release.ts'), 'utf8');
		writeFileSync(join(root, 'scripts/latest_release.ts'), source.replace(
			'https://registry.npmjs.org/', `http://127.0.0.1:${server.port}/`));
		writeFileSync(join(root, 'README.md'), 'baseline README\n');
		git(root, 'init', '-b', 'main');
		git(root, '-c', 'user.name=Test', '-c', 'user.email=test@example.com',
			'add', 'tools.json', 'README.md');
		git(root, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'baseline');
		const before = git(root, 'rev-parse', 'HEAD');
		const commands = ['Validate catalog before sync', 'Fetch latest release info from npm',
			'Validate updated catalog', 'Generate and check README', 'Prepare the validated metadata patch'];
		const child = Bun.spawn(['bash', '-eo', 'pipefail', '-c', commands.map(step).join('\n')],
			{ cwd: root, stdout: 'pipe', stderr: 'pipe',
				env: { ...process.env, GITHUB_OUTPUT: join(root, 'output'), RUNNER_TEMP: root } });
		const [out, err, code] = await Promise.all([
			new Response(child.stdout).text(), new Response(child.stderr).text(), child.exited]);
		expect(code, out + err).toBe(1);
		expect(err).toContain('sync incomplete: missing, malformed');
		const tools = JSON.parse(readFileSync(join(root, 'tools.json'), 'utf8')).categories[0].tools;
		expect(tools['@scope/ok'].version).toBe('2.0.0');
		expect(tools.missing).toEqual(tool);
		expect(tools.malformed).toEqual(tool);
		expect(tools.ignored).toEqual({ ...tool, npm: false });
		expect(readFileSync(join(root, 'README.md'), 'utf8')).toBe('baseline README\n');
		expect(git(root, 'rev-parse', 'HEAD')).toBe(before);
		expect(await Bun.file(join(root, 'metadata.patch')).exists()).toBe(false);
	} finally {
		server.stop(true);
	}
});

function patchFixture() {
	const root = temporary();
	git(root, 'init', '-b', 'main');
	for (const file of ['tools.json', 'README.md', 'unrelated.txt']) writeFileSync(join(root, file), 'baseline\n');
	git(root, 'add', '.');
	git(root, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'baseline');
	const output = join(root, 'output');
	const patch = join(root, 'metadata.patch');
	return { root, output, patch, generate: () => run(root,
		['bash', '-eo', 'pipefail', '-c', step('Prepare the validated metadata patch')],
		{ GITHUB_OUTPUT: output, RUNNER_TEMP: root }) };
}

test('unchanged sync creates no patch to publish', async () => {
	const { root, output, patch, generate } = patchFixture();
	const before = git(root, 'rev-parse', 'HEAD');
	expect(generate().code).toBe(0);
	expect(readFileSync(patch, 'utf8')).toBe('');
	expect(await Bun.file(output).exists()).toBe(false);
	expect(git(root, 'rev-parse', 'HEAD')).toBe(before);
});

test('generation exports only metadata and README without committing', () => {
	const { root, output, patch, generate } = patchFixture();
	const before = git(root, 'rev-parse', 'HEAD');
	for (const file of ['tools.json', 'README.md', 'unrelated.txt']) writeFileSync(join(root, file), 'changed\n');
	expect(generate().code).toBe(0);
	const summary = git(root, 'apply', '--numstat', patch);
	expect(summary.split('\n').map((line) => line.split('\t').at(-1))).toEqual(['README.md', 'tools.json']);
	expect(readFileSync(output, 'utf8')).toBe('changed=true\n');
	expect(git(root, 'rev-parse', 'HEAD')).toBe(before);
});

test('generation rejects invalid whitespace instead of passing a patch', async () => {
	const { root, output, patch, generate } = patchFixture();
	writeFileSync(join(root, 'README.md'), 'invalid \n');
	expect(generate().code).not.toBe(0);
	expect(await Bun.file(patch).exists()).toBe(false);
	expect(await Bun.file(output).exists()).toBe(false);
});
