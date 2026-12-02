// Run: node --test tests/   (from the repo root)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { start, requests } from './mock-server.mjs';
import { runTurn, toMarkdown, DEFAULT_SETTINGS, parseJsonLoose } from '../js/core.js';

const srv = await start();
const base = `http://127.0.0.1:${srv.address().port}/api/v1`;
const settings = { ...DEFAULT_SETTINGS, baseUrl: base, synthesizer: 'mock/synth',
  frontier: ['mock/model-a', 'mock/model-b', 'mock/model-c', 'mock/broken'], webSearch: true, sandbox: true, rounds: 1 };

test('full turn: answers, analysis, probes, final, follow-up turn, export', async () => {
  const log = [];
  const hooks = { beginCall: c => { log.push('begin:' + c.phase + ':' + c.model); return { delta() {}, item() {} }; },
                  endCall: c => log.push('end:' + c.phase), analysis: a => log.push('analysis:' + a.divergences.length) };
  const t1 = await runTurn({ settings, apiKey: 'test-key', turns: [], question: 'À quelle température bout l\'eau à 3000 m ?', hooks });
  const answers = t1.calls.filter(c => c.phase === 'answer');
  assert.equal(answers.length, 4);
  assert.equal(answers.filter(c => c.error).length, 1, 'broken model reported as error, others continue');
  assert.match(answers.find(c => c.model === 'mock/broken').error, /does not support tools/);
  const a = answers.find(c => c.model === 'mock/model-a');
  assert.match(a.text, /90 °C/);
  assert.equal(a.tools.length, 2, 'web_search + shell items kept (doc-style stream without final output)');
  assert.equal(a.annotations[0].url_citation.url, 'https://en.wikipedia.org/wiki/High-altitude_cooking');
  assert.equal(t1.analyses.length, 1);
  assert.deepEqual(t1.analyses[0].divergences[0].models, ['mock/model-a', 'mock/model-b']);
  const probes = t1.calls.filter(c => c.phase === 'probe');
  assert.deepEqual(probes.map(p => p.model).sort(), ['mock/model-a', 'mock/model-b']);
  assert.ok(t1.final && /90 °C/.test(t1.final.text));
  assert.ok(t1.cost > 0);
  // request shape
  const first = requests.find(r => r.model === 'mock/model-b');
  assert.equal(first.stream, true);
  assert.deepEqual(first.tools.map(t => t.type), ['openrouter:web_search', 'openrouter:shell']);
  assert.equal(first.tools[1].parameters.engine, 'openrouter');
  const analysisReq = requests.find(r => r.input[0].content[0].text.includes('ONLY to find'));
  assert.equal(analysisReq.tools, undefined, 'analysis step has no tools');

  // follow-up turn carries history (assistant message must have id/status, else the mock returns 400)
  const t2 = await runTurn({ settings, apiKey: 'test-key', turns: [t1], question: 'Et à 5000 m ?', hooks });
  assert.ok(t2.final);
  const last = requests.at(-1);
  assert.equal(last.input[1].content[0].text, 'À quelle température bout l\'eau à 3000 m ?');
  assert.equal(last.input[2].role, 'assistant');

  const mdText = toMarkdown({ title: 't', turns: [t1, t2] });
  for (const s of ['## Tour 1', '## Tour 2', '### Réponses du panel', '#### mock/model-a', '*Erreur : mock/broken', '### Analyse des écarts (tour 1)',
    '### Relances (tour 1)', '### Synthèse', 'python3 -c', 'High-altitude cooking']) assert.ok(mdText.includes(s), 'markdown contains ' + s);
  console.log(log.slice(0, 12).join('\n'));
});

test('bad key surfaces a readable error', async () => {
  await assert.rejects(runTurn({ settings, apiKey: 'nope', turns: [], question: 'x' }), /No auth credentials found/);
});

test('parseJsonLoose', () => {
  assert.deepEqual(parseJsonLoose('blah ```json\n{"a":1}\n``` end'), { a: 1 });
  assert.deepEqual(parseJsonLoose('Here: {"a":{"b":2}} ok'), { a: { b: 2 } });
  assert.equal(parseJsonLoose('nothing'), null);
});

test.after(() => srv.close());
