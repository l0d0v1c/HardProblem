// End-to-end UI test: static server + mock OpenRouter + headless Chrome driven over CDP.
// Run from the repo root: node tests/browser.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { start } from './mock-server.mjs';

const root = path.resolve(import.meta.dirname, '..');
const tmp = path.join(root, 'tmp');
fs.mkdirSync(path.join(tmp, 'dl'), { recursive: true });
for (const f of fs.readdirSync(path.join(tmp, 'dl'))) fs.unlinkSync(path.join(tmp, 'dl', f));

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const stat = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => stat.listen(0, '127.0.0.1', r));
const mock = await start();
const site = `http://127.0.0.1:${stat.address().port}/index.html`;
const api = `http://127.0.0.1:${mock.address().port}/api/v1`;

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(tmp, 'chrome')}`,
  '--no-first-run', '--window-size=1400,1000', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((res, rej) => {
  let err = '';
  chrome.stderr.on('data', d => { err += d; const m = err.match(/ws:\/\/[^\s]+/); if (m) res(m[0]); });
  setTimeout(() => rej(new Error('chrome did not start')), 15000);
});
const browserWs = new WebSocket(wsUrl);
await new Promise(r => browserWs.onopen = r);
let id = 0; const pending = new Map(); const listeners = [];
browserWs.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } else listeners.forEach(l => l(d)); };
const send = (method, params = {}, sessionId) => new Promise((r, j) => { const i = ++id; pending.set(i, d => d.error ? j(new Error(method + ': ' + d.error.message)) : r(d.result)); browserWs.send(JSON.stringify({ id: i, method, params, sessionId })); });

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
const errors = [];
listeners.push(d => {
  if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value || a.description).join(' '));
});
await S('Runtime.enable'); await S('Page.enable');
await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: path.join(tmp, 'dl') });
const ev = async (expr) => { const r = await S('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const waitFor = async (expr, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(expr)) return; await sleep(100); } throw new Error('timeout: ' + expr); };
const shot = async (name) => { const { data } = await S('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); fs.writeFileSync(path.join(tmp, name), Buffer.from(data, 'base64')); };
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) process.exitCode = 1; };

try {
  await S('Page.navigate', { url: site });
  await waitFor('document.readyState === "complete" && !!document.querySelector("#settings")');
  check(await ev('document.querySelector("#settings").open'), 'settings dialog opens when no key is stored');
  await ev(`localStorage.clear(); localStorage.setItem('hp.key','test-key'); localStorage.setItem('hp.settings', JSON.stringify({baseUrl:'${api}', synthesizer:'mock/synth', frontier:['mock/model-a','mock/model-b','mock/model-c'], webSearch:true, sandbox:true, rounds:1})); true`);
  await S('Page.reload'); await sleep(300);
  await waitFor('document.readyState === "complete" && document.querySelectorAll("#models option").length === 4');
  check(!(await ev('document.querySelector("#settings").open')), 'no settings dialog once key is stored');
  check((await ev('document.querySelector("#panel-summary").textContent')).startsWith('3 modèles'), 'panel summary shows 3 models');

  // settings dialog: key check against /key
  await ev('document.querySelector("#btn-settings").click()');
  await waitFor('document.querySelector("#key-status").textContent.includes("Clé valide")');
  check(true, 'key status: ' + await ev('document.querySelector("#key-status").textContent'));
  await ev('document.querySelector("#save-settings").click()');

  await ev(`document.querySelector('#question').value = "À quelle température bout l'eau à 3000 m ?"; document.querySelector('#ask-form').requestSubmit(); true`);
  await waitFor('document.querySelectorAll(".turn .final.done").length === 1');
  const r1 = await ev(`(() => { const t = document.querySelector('.turn'); return {
    panel: t.querySelectorAll('.panel .card').length, errs: t.querySelectorAll('.card.error').length,
    divs: t.querySelectorAll('.divs > li').length, probes: t.querySelectorAll('.round .cards .card').length,
    final: t.querySelector('.final .body').innerText, tools: t.querySelectorAll('.panel .tool').length,
    sources: t.querySelectorAll('.panel .sources a').length, meta: t.querySelector('.meta-line').textContent,
    status: t.querySelector('.panel .card .status').textContent }; })()`);
  console.log(JSON.stringify(r1));
  check(r1.panel === 3 && r1.errs === 0, '3 panel cards, no error');
  check(r1.divs === 1 && r1.probes === 2, '1 divergence, 2 follow-up cards');
  check(/90 °C/.test(r1.final), 'final synthesis rendered from markdown');
  check(r1.tools === 6 && r1.sources === 3, 'tool calls (web+shell) and sources shown per card');
  check(/coût \$0\.\d+/.test(r1.meta), 'turn cost shown');
  await shot('turn1.png');

  await ev(`document.querySelector('#question').value = 'Et à 5000 m ?'; document.querySelector('#ask-form').requestSubmit(); true`);
  await waitFor('document.querySelectorAll(".turn .final.done").length === 2');
  check(true, 'second turn completed');

  await S('Page.reload'); await sleep(500);
  await waitFor('document.querySelectorAll(".turn").length === 2');
  check(await ev('document.querySelectorAll(".turn .final.done").length') === 2, 'dialog restored from localStorage after reload');

  await ev('document.querySelector("#btn-export-md").click(); document.querySelector("#btn-export-json").click(); true');
  await sleep(1500);
  const files = fs.readdirSync(path.join(tmp, 'dl'));
  console.log('downloads:', files);
  const mdf = files.find(f => f.endsWith('.md')), jsf = files.find(f => f.endsWith('.json'));
  check(mdf && fs.readFileSync(path.join(tmp, 'dl', mdf), 'utf8').includes('## Tour 2'), 'markdown export contains both turns');
  check(jsf && JSON.parse(fs.readFileSync(path.join(tmp, 'dl', jsf), 'utf8')).turns.length === 2, 'json export has 2 turns');
  check(await ev("document.querySelectorAll('.analysis pre.raw').length === document.querySelectorAll('.analysis .rawbox pre.raw').length"), 'analysis raw JSON is folded after completion');
  check(errors.length === 0, 'no console errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
} catch (e) {
  console.log('FAIL', e.message, errors);
  await shot('failure.png').catch(() => {});
  process.exitCode = 1;
} finally {
  chrome.kill(); stat.close(); mock.close();
  setTimeout(() => process.exit(), 200);
}
