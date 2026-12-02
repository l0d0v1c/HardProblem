// Local mock of the OpenRouter endpoints used by the app (models, key, responses/SSE).
// Event shapes follow https://openrouter.ai/docs/api/reference/responses/basic-usage
import http from 'node:http';

export const requests = [];

function sse(res, events) {
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Access-Control-Allow-Origin': '*' });
  res.write(': OPENROUTER PROCESSING\n\n');
  for (const e of events) res.write('data: ' + JSON.stringify(e) + '\n\n');
  res.end('data: [DONE]\n\n');
}

function textOf(input) {
  return input.map(m => (m.content || []).map(c => c.text).join('')).join('\n');
}

function reply(body) {
  const sys = textOf(body.input.filter(m => m.role === 'system'));
  const model = body.model;
  if (sys.includes('ONLY to find the substantive divergences')) {
    const ids = [...textOf(body.input).matchAll(/<answer model="([^"]+)"/g)].map(m => m[1]);
    return { text: '```json\n' + JSON.stringify({
      agreement: 'All agree the boiling point depends on pressure.',
      divergences: [{ id: 'd1', topic: 'Boiling point at 3000 m', positions: { [ids[0]]: '90 °C', [ids[1]]: '95 °C' },
        models: [ids[0], ids[1]], question: 'Compute the boiling point of water at 3000 m with the barometric formula.' }],
    }) + '\n```' };
  }
  if (sys.includes('synthesizer found these disagreements') || sys.includes('found disagreements')) {
    return { text: `**${model}** revises: about 90 °C at 3000 m (70 kPa).`, shell: true };
  }
  if (sys.includes('Write the final answer')) {
    return { text: '# Réponse\n\nL\'eau bout vers **90 °C** à 3000 m.\n\n## Consensus\n- dépend de la pression\n\n## Divergences\n- d1 résolue.' };
  }
  return { text: `Answer from ${model}: water boils at ${model.includes('b') ? '95' : '90'} °C at 3000 m.`, web: true, shell: true };
}

function events(body, r, style) {
  const ev = [{ type: 'response.created', response: { id: 'resp_1', object: 'response', status: 'in_progress' } }];
  const out = [];
  if (r.web) out.push({ type: 'web_search_call', id: 'ws_1', status: 'completed', action: { type: 'search', query: 'boiling point water altitude' } });
  if (r.shell) out.push({ type: 'openrouter:shell', id: 'sh_1', status: 'completed', call_id: 'c1',
    action: { commands: ['python3 -c "print(100-3000/300)"'] }, output: [{ stdout: '90.0\n', stderr: '', outcome: { type: 'exit', exit_code: 0 } }] });
  out.forEach((it, i) => { ev.push({ type: 'response.output_item.added', output_index: i, item: { ...it, status: 'in_progress' } }); ev.push({ type: 'response.output_item.done', output_index: i, item: it }); });
  const idx = out.length;
  const ann = r.web ? [{ type: 'url_citation', url_citation: { url: 'https://en.wikipedia.org/wiki/High-altitude_cooking', title: 'High-altitude cooking', start_index: 0, end_index: 5 } }] : [];
  const msg = { type: 'message', id: 'msg_1', role: 'assistant', status: 'completed', content: [{ type: 'output_text', text: r.text, annotations: ann }] };
  ev.push({ type: 'response.output_item.added', output_index: idx, item: { ...msg, status: 'in_progress', content: [] } });
  const chunks = r.text.match(/.{1,12}/gs);
  for (const c of chunks) ev.push(style === 'doc'
    ? { type: 'response.content_part.delta', output_index: idx, content_index: 0, delta: c }
    : { type: 'response.output_text.delta', output_index: idx, content_index: 0, delta: c });
  ev.push({ type: 'response.output_item.done', output_index: idx, item: msg });
  const usage = { input_tokens: 100, output_tokens: 50, total_tokens: 150, cost: 0.0012 };
  ev.push(style === 'doc'
    ? { type: 'response.done', response: { id: 'resp_1', status: 'completed', usage } }
    : { type: 'response.completed', response: { id: 'resp_1', status: 'completed', output: [...out, msg], usage } });
  return ev;
}

export function start(port = 0) {
  const srv = http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET,POST' });
      return res.end();
    }
    const json = (code, o) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify(o)); };
    if (req.url.endsWith('/models')) return json(200, { data: [
      { id: 'mock/model-a', name: 'Model A', pricing: { prompt: '0.000001', completion: '0.000002' } },
      { id: 'mock/model-b', name: 'Model B', pricing: { prompt: '0.000001', completion: '0.000002' } },
      { id: 'mock/model-c', name: 'Model C', pricing: { prompt: '0.000001', completion: '0.000002' } },
      { id: 'mock/synth', name: 'Synth', pricing: { prompt: '0.000001', completion: '0.000002' } }] });
    if (req.url.endsWith('/key')) return json(req.headers.authorization === 'Bearer test-key' ? 200 : 401, { data: { usage: 1.5, limit: 10 } });
    if (req.url.endsWith('/responses') && req.method === 'POST') {
      let raw = ''; for await (const c of req) raw += c;
      const body = JSON.parse(raw);
      requests.push(body);
      if (req.headers.authorization !== 'Bearer test-key') return json(401, { error: { code: 401, message: 'No auth credentials found' } });
      if (body.model === 'mock/broken') return json(400, { error: { code: 'bad', message: 'Model does not support tools' } });
      for (const m of body.input) if (m.role === 'assistant' && (!m.id || !m.status)) return json(400, { error: { message: 'assistant message missing id/status' } });
      await new Promise(r => setTimeout(r, 30));
      return sse(res, events(body, reply(body), body.model.endsWith('-a') ? 'doc' : 'openai'));
    }
    json(404, { error: { message: 'not found' } });
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const s = await start(Number(process.argv[2] || 8788));
  console.log('mock on', s.address().port);
}
