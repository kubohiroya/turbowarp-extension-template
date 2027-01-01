import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {checkDistributionArchives} from '../../scripts/check-distribution.ts';
import {readDistribution} from '../../scripts/distribution-artifacts.ts';
import {browserCheck} from './browser.mjs';

const root = resolve(import.meta.dirname, '../..');
const dir = mkdtempSync(join(import.meta.dirname, 'probe-'));
const run = (...args) => execFileSync(process.execPath, args, {cwd: dir});
const read = file => readFileSync(join(dir, file));
const write = (file, data) => writeFileSync(join(dir, file), data);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const bundle = 'dist/example-extension.js';
const tools = join(root, 'node_modules/@kubohiroya/turbowarp-extension-tools/bin/turbowarp-extension-tools.js');
const mode = 'development';

async function build(dev = false) {
  run(join(root, 'node_modules/vite/bin/vite.js'), 'build', ...(dev ? ['--mode', mode] : []));
  const files = ['example-extension.js', 'extension-development.json', 'extension-manifest.json', 'extension-package.json'];
  if (dev) files.push('example-extension.js.map');
  assert.deepEqual(readdirSync(join(dir, 'dist')).sort(), files.sort());
  await readDistribution(dir);
  const meta = JSON.parse(read('dist/extension-development.json'));
  for (const item of [meta.bundle, meta.api, ...(dev ? [meta.sourceMap] : [])]) {
    assert.equal(item.sha256, hash(read('dist/' + item.file)));
  }
  if (process.env.DESKTOP_CHECKOUT) {
    const module = pathToFileURL(resolve(process.env.DESKTOP_CHECKOUT, 'src-main/local-extension-development.js'));
    const {openDirectory, readDevelopmentBuild} = (await import(module.href)).default;
    const desktop = await readDevelopmentBuild(await openDirectory(dir));
    assert.deepEqual(Buffer.from(desktop.bytes), read(bundle));
  }
  return read(bundle);
}

try {
  for (const file of ['src', 'scripts', 'package.json', 'LICENSE', 'vite.config.ts', 'samples',
    'extension-build.json', 'pnpm-lock.yaml', 'tsconfig.json', 'docs']) {
    cpSync(join(root, file), join(dir, file), {recursive: true});
  }
  const entry = read('src/index.ts').toString();
  // (module (func (export "answer") (result i32) i32.const 42))
  const bytes = Buffer.from('0061736d010000000105016000017f03020100070a0106616e7377657200000a06010400412a0b', 'hex');
  const shader = '@compute @workgroup_size(1) fn main() {}';
  write('src/answer.wasm', bytes);
  write('src/shader.wgsl', shader);
  const worker = "import {expose} from 'comlink'; expose({answer: () => 42});";
  write('src/task.ts', worker);
  const parts = {
    worker: `
      import Task from './task.ts?worker&inline';
      import {wrap, releaseProxy} from 'comlink';
      globalThis.requestAnswer = async () => {
        const task = new Task();
        const remote = wrap(task);
        let timer;
        try {
          return await Promise.race([remote.answer(), new Promise((_, reject) => {
            task.onerror = () => reject(Error('worker blocked'));
            timer = setTimeout(() => reject(Error('worker timeout')), 3000);
          })]);
        } finally {
          clearTimeout(timer);
          remote[releaseProxy]();
          task.terminate();
        }
      };`,
    wasm: `import url from './answer.wasm?url&inline';
      globalThis.wasmBytes = Uint8Array.from(atob(url.split(',')[1]), c => c.charCodeAt(0));`,
    wgsl: "import text from './shader.wgsl?raw'; globalThis.shader = text;"
  };
  const combined = Object.values(parts).join('\n');
  write('src/generated.ts', `globalThis.wasmBytes = new Uint8Array([${[...bytes]}]);
    globalThis.shader = ${JSON.stringify(shader)};`);
  const generated = parts.worker + "\nimport './generated.ts';";
  for (const [name, code] of Object.entries({baseline: '', ...parts, generated, combined})) {
    write('src/index.ts', entry + '\n' + code);
    const js = await build();
    console.log(name, js.length, hash(js));
    if (name === 'generated') await browserCheck(js, shader, false);
  }
  const expected = read(bundle);
  write('src/task.ts', worker.replace('42', '43'));
  assert.notDeepEqual(await build(), expected);
  write('src/task.ts', worker);
  await build(true);
  assert.deepEqual(await build(), expected);
  await checkDistributionArchives(dir);
  run(tools, 'samples', 'build');
  run(tools, 'pages');
  assert.deepEqual(read('_site/' + bundle), expected);
  await browserCheck(expected, shader, true);
} finally {
  rmSync(dir, {recursive: true, force: true});
}
