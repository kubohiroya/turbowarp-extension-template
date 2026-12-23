import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {chromium} from 'playwright-core';

// Exercise a classic script, first in a window and then inside a Worker.
// Scratch is a registration stub. These are not full Editor integration tests.
const harness = `
  const urls = [];
  const create = URL.createObjectURL.bind(URL);
  URL.createObjectURL = blob => {const url = create(blob); urls.push(url); return url;};
  let registrations = 0;
  globalThis.Scratch = {extensions: {
    unsandboxed: typeof window !== 'undefined',
    register() { registrations++; }
  }};
  async function probe() {
    const answer = await requestAnswer().catch(() => 'blocked');
    const wasm = await WebAssembly.instantiate(wasmBytes)
      .then(result => result.instance.exports.answer(), () => 'blocked');
    const revoked = await Promise.all(urls.map(url => fetch(url).then(() => false, () => true)));
    return {answer, wasm, shader, registrations, revoked};
  }
`;

export async function browserCheck(js, shader, full) {
  const extra = [];
  const server = createServer((request, response) => {
    const path = request.url;
    const worker = path === '/deny-worker' ? "'none'" : "'self' blob:";
    const wasm = path === '/deny-wasm' ? '' : "'wasm-unsafe-eval'";
    if (path === '/script.js' || path === '/sandbox.js') {
      response.setHeader('Content-Type', 'text/javascript');
      response.end(harness + '\n' + js + (path === '/sandbox.js' ? '\nprobe().then(v => postMessage(v));' : ''));
      return;
    }
    if (!['/', '/deny-worker', '/deny-wasm', '/favicon.ico'].includes(path)) extra.push(path);
    response.setHeader('Content-Security-Policy', `script-src 'self' ${wasm}; worker-src ${worker}`);
    response.setHeader('Content-Type', 'text/html');
    response.end('<script src="/script.js"></script>');
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  try {
    browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
      args: ['--disable-webgpu']});
    console.log('Chromium', browser.version());
    const page = await browser.newPage();
    const origin = 'http://127.0.0.1:' + server.address().port;
    for (const path of full ? ['/', '/deny-worker', '/deny-wasm'] : ['/']) {
      await page.goto(origin + path);
      const result = await page.evaluate(() => probe());
      console.log(path, result);
      assert.deepEqual(result, {
        answer: path === '/deny-worker' ? 'blocked' : 42,
        wasm: path === '/deny-wasm' ? 'blocked' : 42,
        shader, registrations: 1, revoked: [true]
      });
      if (path === '/') {
        const child = await page.evaluate(() => new Promise((resolve, reject) => {
          const worker = new Worker('/sandbox.js');
          const timer = setTimeout(() => {worker.terminate(); reject(Error('nested Worker timeout'));}, 5000);
          worker.onmessage = event => {clearTimeout(timer); worker.terminate(); resolve(event.data);};
        }));
        assert.deepEqual(child, result);
      }
    }
    assert.deepEqual(extra, []);
  } finally {
    await browser?.close();
    server.close();
  }
}
