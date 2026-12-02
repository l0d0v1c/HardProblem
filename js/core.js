// Orchestration core: no DOM access, so it runs in the browser and under Node.
// Talks to the OpenRouter Responses API (POST /api/v1/responses, streamed SSE).

export const DEFAULT_SETTINGS = {
  baseUrl: 'https://openrouter.ai/api/v1',
  synthesizer: 'anthropic/claude-opus-5.5',
  frontier: [
    'anthropic/claude-opus-5.5',
    'openai/gpt-5.6-sol',
    '~google/gemini-pro-latest',
    'x-ai/grok-4.7',
  ],
  webSearch: true,
  sandbox: false,
  synthTools: true,
  rounds: 1,
  maxDivergences: 3,
  reasoningEffort: '',
};

const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function userMsg(text) {
  return { type: 'message', role: 'user', content: [{ type: 'input_text', text }] };
}
export function systemMsg(text) {
  return { type: 'message', role: 'system', content: [{ type: 'input_text', text }] };
}
export function assistantMsg(text) {
  return {
    type: 'message', role: 'assistant', id: 'msg_' + rid(), status: 'completed',
    content: [{ type: 'output_text', text, annotations: [] }],
  };
}

export function buildTools({ webSearch, sandbox }) {
  const tools = [];
  if (webSearch) tools.push({ type: 'openrouter:web_search', parameters: { max_results: 5 } });
  if (sandbox) tools.push({ type: 'openrouter:shell', parameters: { engine: 'openrouter' } });
  return tools;
}

// ---------- SSE ----------

async function* sseEvents(body) {
  const reader = body.getReader();
  const dec = new TextDecoder();
  let buf = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let idx;
    while ((idx = buf.search(/\r?\n\r?\n/)) !== -1) {
      const chunk = buf.slice(0, idx);
      buf = buf.slice(idx).replace(/^\r?\n\r?\n/, '');
      const data = chunk.split(/\r?\n/)
        .filter(l => l.startsWith('data:'))
        .map(l => l.slice(5).replace(/^ /, ''))
        .join('\n');
      if (!data) continue; // comments such as ": OPENROUTER PROCESSING"
      if (data === '[DONE]') return;
      try { yield JSON.parse(data); } catch { /* ignore malformed keep-alive */ }
    }
  }
}

export function extractOutput(output) {
  let text = '';
  const annotations = [];
  const tools = [];
  for (const item of output || []) {
    if (!item) continue;
    if (item.type === 'message') {
      for (const part of item.content || []) {
        if (part.type === 'output_text' || part.type === 'text') {
          text += (text && !text.endsWith('\n') ? '\n\n' : '') + (part.text || '');
          for (const a of part.annotations || []) annotations.push(a);
        }
      }
    } else if (item.type !== 'reasoning') {
      tools.push(item);
    }
  }
  return { text, annotations, tools };
}

// One streamed call. `ui` receives delta(text), item(item, phase), meta(obj).
export async function callModel({ settings, apiKey, model, input, tools, ui = {}, signal, fetchImpl }) {
  const f = fetchImpl || globalThis.fetch;
  const body = { model, input, stream: true };
  if (tools && tools.length) body.tools = tools;
  if (settings.reasoningEffort) body.reasoning = { effort: settings.reasoningEffort };

  const res = await f(settings.baseUrl.replace(/\/$/, '') + '/responses', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + apiKey,
      'Content-Type': 'application/json',
      'Accept': 'text/event-stream',
      'X-Title': 'HardProblem',
      ...(globalThis.location ? { 'HTTP-Referer': globalThis.location.origin } : {}),
    },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) {
    let msg = res.status + ' ' + res.statusText;
    try { const j = await res.json(); msg = (j.error && (j.error.message || j.error.code)) || msg; } catch {}
    throw new Error(`${model}: ${msg}`);
  }

  const items = [];
  let streamed = '';
  let final = null;
  const ctype = res.headers.get('content-type') || '';
  if (!ctype.includes('text/event-stream')) {
    final = await res.json();
  } else {
    for await (const ev of sseEvents(res.body)) {
      const t = ev.type || '';
      if (t.endsWith('.output_text.delta') || t === 'response.content_part.delta') {
        if (typeof ev.delta === 'string') { streamed += ev.delta; ui.delta && ui.delta(ev.delta); }
      } else if (t === 'response.output_item.added') {
        if (ev.item && ev.item.type !== 'message' && ev.item.type !== 'reasoning') ui.item && ui.item(ev.item, 'added');
      } else if (t === 'response.output_item.done') {
        if (ev.item) {
          items[ev.output_index ?? items.length] = ev.item;
          if (ev.item.type !== 'message' && ev.item.type !== 'reasoning') ui.item && ui.item(ev.item, 'done');
        }
      } else if (t === 'response.completed' || t === 'response.done' || t === 'response.incomplete') {
        final = ev.response || final;
      } else if (t === 'response.failed' || t === 'error') {
        const e = ev.error || (ev.response && ev.response.error) || {};
        throw new Error(`${model}: ${e.message || e.code || 'response failed'}`);
      }
    }
  }

  const output = (final && final.output && final.output.length) ? final.output : items.filter(Boolean);
  const ex = extractOutput(output);
  const text = ex.text || streamed;
  if (!text && !ex.tools.length) throw new Error(`${model}: empty response`);
  const usage = final && final.usage ? final.usage : null;
  ui.meta && ui.meta({ usage, status: final && final.status });
  return { text, annotations: ex.annotations, tools: ex.tools, usage, status: final && final.status };
}

// ---------- Prompts ----------

const FRONTIER_SYSTEM = (opts) => `You are one of several frontier AI models consulted independently on the same question. A separate synthesizer model will compare your answer with the others.
- Answer in the language of the user's question.
- Be rigorous: state your confidence, separate facts from inference, give numbers with units and dates.
${opts.webSearch ? '- You have a web search tool: use it for anything time-sensitive, factual or checkable, and cite the URLs you rely on.\n' : ''}${opts.sandbox ? '- You have a sandboxed shell (openrouter:shell): use it to compute, simulate or verify claims when that is more reliable than reasoning alone, and report what you ran.\n' : ''}- Earlier assistant turns in this conversation are syntheses produced by the synthesizer from several models, not necessarily your own words.`;

const ANALYZE_SYSTEM = `You are the synthesizer of a panel of frontier AI models. You receive the user's question and the panel's answers.
Your job in this step is ONLY to find the substantive divergences between the answers: contradictory facts, figures, recommendations, interpretations, or something important that one model asserts and others omit or contest. Ignore differences of style or length.
Return ONLY a JSON object, no prose, with this shape:
{"agreement": "short summary of what the models agree on",
 "divergences": [
   {"id": "d1", "topic": "short title", "positions": {"<model id>": "its position"}, "models": ["<model ids to question>"], "question": "a precise question that forces the models to resolve this point, e.g. by checking a source or running a computation"}
 ]}
Use the exact model ids given. List at most MAXDIV divergences, the most consequential first. An empty list is a valid answer if the answers agree.`;

const PROBE_SYSTEM = (opts) => `You are one of several frontier AI models on a panel. A synthesizer compared your earlier answer with the other models' and found disagreements. For each point, either maintain your position with stronger justification or revise it, and say clearly which. Do not defer to the majority without a reason.
${opts.webSearch ? 'Use web search to check facts and cite URLs. ' : ''}${opts.sandbox ? 'Use the sandboxed shell to verify computations. ' : ''}Answer in the language of the user's question.`;

const FINAL_SYSTEM = `You are the synthesizer of a panel of frontier AI models. Write the final answer to the user's question from the panel's initial answers, the divergence analysis and the models' replies to your follow-up questions.
- Answer in the language of the user's question, in Markdown.
- Start with the answer itself, as a direct and complete response.
- Then a section on points of consensus, a section on the divergences and how they were resolved (name the models and say who changed position and why), and a section on remaining uncertainties.
- Weigh arguments and evidence, not votes. Keep the source URLs the models cited.
- Do not invent sources or facts that no model provided unless you verified them yourself with a tool.`;

// ---------- Helpers ----------

export function parseJsonLoose(text) {
  if (!text) return null;
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const cand = fence ? fence[1] : text;
  const a = cand.indexOf('{');
  const b = cand.lastIndexOf('}');
  if (a === -1 || b <= a) return null;
  try { return JSON.parse(cand.slice(a, b + 1)); } catch { return null; }
}

function historyInput(turns) {
  const out = [];
  for (const t of turns) {
    if (!t.final || !t.final.text) continue;
    out.push(userMsg(t.question));
    out.push(assistantMsg(t.final.text));
  }
  return out;
}

export function sourcesOf(call) {
  const urls = new Map();
  for (const a of call.annotations || []) {
    const c = a.url_citation || a;
    if (c && c.url) urls.set(c.url, c.title || c.url);
  }
  return [...urls].map(([url, title]) => ({ url, title }));
}

function answerBlock(call) {
  const src = sourcesOf(call);
  const srcTxt = src.length ? `\nSources cited: ${src.map(s => s.url).join(' ; ')}` : '';
  return `<answer model="${call.model}">\n${call.text}${srcTxt}\n</answer>`;
}

export function costOf(usage) {
  if (!usage) return 0;
  return Number(usage.cost ?? usage.total_cost ?? 0) || 0;
}

// ---------- Turn orchestration ----------
// hooks.beginCall({id, phase, model, label}) -> {delta, item, meta}
// hooks.endCall(call), hooks.analysis(analysis, round)

export async function runTurn({ settings, apiKey, turns, question, hooks = {}, signal, fetchImpl }) {
  const frontier = settings.frontier.filter(Boolean);
  if (frontier.length < 2) throw new Error('Choisissez au moins deux modèles frontière.');
  const tools = buildTools(settings);
  const synthTools = settings.synthTools ? tools : [];
  const history = historyInput(turns);
  const turn = { id: rid(), question, startedAt: new Date().toISOString(), calls: [], analyses: [], final: null, settings: structuredClone(settings) };

  const exec = async (phase, model, input, callTools, label, extra = {}) => {
    const call = { id: rid(), phase, model, label: label || model, startedAt: new Date().toISOString(), ...extra };
    const ui = hooks.beginCall ? hooks.beginCall(call) || {} : {};
    try {
      const r = await callModel({ settings, apiKey, model, input, tools: callTools, ui, signal, fetchImpl });
      Object.assign(call, r);
    } catch (e) {
      if (signal && signal.aborted) call.error = 'interrompu';
      else call.error = String(e.message || e);
    }
    call.endedAt = new Date().toISOString();
    turn.calls.push(call);
    hooks.endCall && hooks.endCall(call);
    return call;
  };

  // 1. Independent answers
  const fSys = systemMsg(FRONTIER_SYSTEM(settings));
  const initial = await Promise.all(frontier.map(m =>
    exec('answer', m, [fSys, ...history, userMsg(question)], tools)));
  if (signal && signal.aborted) throw new Error('interrompu');
  const ok = initial.filter(c => !c.error);
  if (ok.length === 0) throw new Error('Aucun modèle frontière n\'a répondu : ' + initial.map(c => c.error).join(' | '));

  // latest position of each model
  const latest = new Map(ok.map(c => [c.model, c]));
  const probes = [];

  // 2. Divergence analysis + follow-up questions
  for (let round = 1; round <= settings.rounds && ok.length >= 2; round++) {
    const material = [
      `<question>\n${question}\n</question>`,
      ...ok.map(answerBlock),
      ...probes.map(p => `<follow_up model="${p.model}" round="${p.round}">\n${p.text}\n</follow_up>`),
    ].join('\n\n');
    const sys = systemMsg(ANALYZE_SYSTEM.replace('MAXDIV', String(settings.maxDivergences)));
    const aCall = await exec('analysis', settings.synthesizer,
      [sys, ...history, userMsg(material + `\n\nModel ids: ${ok.map(c => c.model).join(', ')}`)],
      [], `Analyse des écarts (tour ${round})`, { round });
    if (aCall.error) break;
    const parsed = parseJsonLoose(aCall.text) || { agreement: '', divergences: [], parseError: true };
    const divs = (parsed.divergences || []).slice(0, settings.maxDivergences).map((d, i) => ({
      ...d,
      id: d.id || 'd' + (i + 1),
      models: (Array.isArray(d.models) && d.models.length ? d.models : Object.keys(d.positions || {}))
        .filter(m => latest.has(m)),
    }));
    const analysis = { round, agreement: parsed.agreement || '', divergences: divs, parseError: !!parsed.parseError, callId: aCall.id };
    turn.analyses.push(analysis);
    hooks.analysis && hooks.analysis(analysis);
    if (!divs.length) break;

    // one consolidated follow-up per model
    const byModel = new Map();
    for (const d of divs) {
      const targets = d.models.length ? d.models : [...latest.keys()];
      for (const m of targets) {
        if (!byModel.has(m)) byModel.set(m, []);
        byModel.get(m).push(d);
      }
    }
    const pSys = systemMsg(PROBE_SYSTEM(settings));
    const roundProbes = await Promise.all([...byModel].map(([m, ds]) => {
      const own = latest.get(m);
      const points = ds.map(d => {
        const others = Object.entries(d.positions || {})
          .filter(([k]) => k !== m).map(([k, v]) => `  - ${k}: ${v}`).join('\n');
        return `### ${d.id} — ${d.topic}\nYour position: ${(d.positions || {})[m] || '(not stated)'}\nOther positions:\n${others || '  (none)'}\nQuestion: ${d.question}`;
      }).join('\n\n');
      const input = [pSys, ...history, userMsg(question), assistantMsg(own.text),
        userMsg(`The synthesizer found these disagreements between your answer and other models:\n\n${points}\n\nAddress each point.`)];
      return exec('probe', m, input, tools, `${m} — relance (tour ${round})`, { round, divergences: ds.map(d => d.id) });
    }));
    for (const p of roundProbes) {
      if (!p.error) { probes.push(p); latest.set(p.model, p); }
    }
    if (signal && signal.aborted) throw new Error('interrompu');
  }

  // 3. Final synthesis
  const analysesTxt = turn.analyses.map(a =>
    `<analysis round="${a.round}">\nAgreement: ${a.agreement}\n${a.divergences.map(d => `- ${d.id} ${d.topic}: ${JSON.stringify(d.positions || {})}\n  question: ${d.question}`).join('\n')}\n</analysis>`).join('\n\n');
  const finalMaterial = [
    `<question>\n${question}\n</question>`,
    ...ok.map(answerBlock),
    analysesTxt,
    ...probes.map(p => {
      const src = sourcesOf(p);
      return `<follow_up model="${p.model}" round="${p.round}" points="${p.divergences.join(',')}">\n${p.text}${src.length ? '\nSources cited: ' + src.map(s => s.url).join(' ; ') : ''}\n</follow_up>`;
    }),
  ].filter(Boolean).join('\n\n');
  const fCall = await exec('final', settings.synthesizer,
    [systemMsg(FINAL_SYSTEM), ...history, userMsg(finalMaterial)], synthTools, 'Synthèse');
  turn.final = fCall.error ? null : { text: fCall.text, callId: fCall.id };
  turn.endedAt = new Date().toISOString();
  turn.cost = turn.calls.reduce((s, c) => s + costOf(c.usage), 0);
  if (fCall.error) { turn.error = fCall.error; }
  return turn;
}

// ---------- Export ----------

function toolMarkdown(t) {
  if (t.type === 'openrouter:shell' || t.type === 'shell_call' || t.type === 'shell_call_output') {
    const cmds = (t.action && t.action.commands) || (t.arguments && (typeof t.arguments === 'string' ? safeParse(t.arguments).commands : t.arguments.commands)) || [];
    const outs = Array.isArray(t.output) ? t.output : [];
    let s = '```sh\n' + (cmds.join('\n') || '(commands not reported)') + '\n```\n';
    for (const o of outs) {
      if (o.stdout) s += '```text\n' + o.stdout.trim() + '\n```\n';
      if (o.stderr) s += '```text\n[stderr]\n' + o.stderr.trim() + '\n```\n';
    }
    return s;
  }
  const q = (t.action && (t.action.query || (t.action.queries || []).join(' ; '))) || t.query || '';
  return `- \`${t.type}\`${q ? ' — ' + q : ''}\n`;
}

function safeParse(s) { try { return JSON.parse(s); } catch { return {}; } }

export function toMarkdown(conv) {
  const L = [];
  L.push(`# ${conv.title || 'HardProblem — dialogue'}`, '');
  L.push(`Exporté le ${new Date().toISOString()}`, '');
  conv.turns.forEach((t, i) => {
    const s = t.settings || {};
    L.push(`## Tour ${i + 1} — question`, '', t.question, '');
    L.push(`*Synthétiseur : \`${s.synthesizer}\` · Panel : ${(s.frontier || []).filter(Boolean).map(m => '`' + m + '`').join(', ')} · Web : ${s.webSearch ? 'oui' : 'non'} · Sandbox : ${s.sandbox ? 'oui' : 'non'}${t.cost ? ` · Coût : $${t.cost.toFixed(4)}` : ''}*`, '');
    const byPhase = (p) => t.calls.filter(c => c.phase === p);
    L.push('### Réponses du panel', '');
    for (const c of byPhase('answer')) L.push(...callMd(c, `#### ${c.model}`));
    t.analyses.forEach(a => {
      L.push(`### Analyse des écarts (tour ${a.round})`, '');
      if (a.agreement) L.push(`**Consensus :** ${a.agreement}`, '');
      if (!a.divergences.length) L.push('Aucune divergence substantielle.', '');
      for (const d of a.divergences) {
        L.push(`- **${d.id} — ${d.topic}**`);
        for (const [m, p] of Object.entries(d.positions || {})) L.push(`  - \`${m}\` : ${p}`);
        L.push(`  - *Question posée :* ${d.question}`);
      }
      L.push('');
      const probes = byPhase('probe').filter(c => c.round === a.round);
      if (probes.length) {
        L.push(`### Relances (tour ${a.round})`, '');
        for (const c of probes) L.push(...callMd(c, `#### ${c.model}`));
      }
    });
    L.push('### Synthèse', '');
    L.push(t.final ? t.final.text : `*(échec : ${t.error || 'inconnu'})*`, '');
    const fc = t.calls.find(c => c.phase === 'final');
    if (fc) L.push(...toolsAndSources(fc));
    L.push('---', '');
  });
  return L.join('\n');
}

function toolsAndSources(c) {
  const L = [];
  if (c.tools && c.tools.length) {
    L.push('<details><summary>Outils utilisés</summary>', '');
    for (const t of c.tools) L.push(toolMarkdown(t));
    L.push('</details>', '');
  }
  const src = sourcesOf(c);
  if (src.length) {
    L.push('Sources :');
    for (const s of src) L.push(`- [${s.title.replace(/[[\]]/g, '')}](${s.url})`);
    L.push('');
  }
  return L;
}

function callMd(c, heading) {
  const L = [heading, ''];
  if (c.error) { L.push(`*Erreur : ${c.error}*`, ''); return L; }
  L.push(c.text || '', '');
  L.push(...toolsAndSources(c));
  return L;
}
