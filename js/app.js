import { marked } from '../vendor/marked.esm.js';
import DOMPurify from '../vendor/purify.es.js';
import { DEFAULT_SETTINGS, runTurn, toMarkdown, sourcesOf, costOf } from './core.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const LS = { settings: 'hp.settings', key: 'hp.key', conv: 'hp.conv' };

DOMPurify.addHook('afterSanitizeAttributes', node => {
  if (node.tagName === 'A') { node.setAttribute('target', '_blank'); node.setAttribute('rel', 'noopener noreferrer'); }
});
const md = (text) => DOMPurify.sanitize(marked.parse(text || '', { gfm: true, breaks: false }));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- state ----------

let settings = loadSettings();
let apiKey = localStorage.getItem(LS.key) || sessionStorage.getItem(LS.key) || '';
let conv = loadConv();
let modelIndex = new Map();
let controller = null;

function loadSettings() {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(LS.settings) || '{}') }; }
  catch { return { ...DEFAULT_SETTINGS }; }
}
function loadConv() {
  try {
    const c = JSON.parse(localStorage.getItem(LS.conv) || 'null');
    if (c && Array.isArray(c.turns)) return c;
  } catch {}
  return newConv();
}
function newConv() { return { format: 'hardproblem/1', title: '', createdAt: new Date().toISOString(), turns: [] }; }
function saveConv() {
  try { localStorage.setItem(LS.conv, JSON.stringify(conv)); }
  catch (e) { toast('Dialogue trop volumineux pour le stockage local : exportez-le. (' + e.message + ')'); }
}

// ---------- settings dialog ----------

const dlg = $('#settings');

function fillSettingsForm() {
  $('#api-key').value = apiKey;
  $('#remember-key').checked = !!localStorage.getItem(LS.key);
  $('#synthesizer').value = settings.synthesizer;
  $$('.fm').forEach((el, i) => { el.value = settings.frontier[i] || ''; });
  $('#web-search').checked = settings.webSearch;
  $('#sandbox').checked = settings.sandbox;
  $('#synth-tools').checked = settings.synthTools;
  $('#rounds').value = String(settings.rounds);
  $('#max-div').value = String(settings.maxDivergences);
  $('#effort').value = settings.reasoningEffort || '';
  $('#base-url').value = settings.baseUrl;
  validateModels();
}

function readSettingsForm() {
  apiKey = $('#api-key').value.trim();
  localStorage.removeItem(LS.key); sessionStorage.removeItem(LS.key);
  if (apiKey) ($('#remember-key').checked ? localStorage : sessionStorage).setItem(LS.key, apiKey);
  settings = {
    ...settings,
    synthesizer: $('#synthesizer').value.trim(),
    frontier: $$('.fm').map(el => el.value.trim()).filter(Boolean),
    webSearch: $('#web-search').checked,
    sandbox: $('#sandbox').checked,
    synthTools: $('#synth-tools').checked,
    rounds: Number($('#rounds').value),
    maxDivergences: Number($('#max-div').value),
    reasoningEffort: $('#effort').value,
    baseUrl: $('#base-url').value.trim() || DEFAULT_SETTINGS.baseUrl,
  };
  localStorage.setItem(LS.settings, JSON.stringify(settings));
  updatePanelSummary();
  checkKey();
}

function validateModels() {
  if (!modelIndex.size) return;
  for (const el of [$('#synthesizer'), ...$$('.fm')]) {
    const v = el.value.trim();
    el.classList.toggle('unknown', !!v && !modelIndex.has(v));
    el.title = v && !modelIndex.has(v) ? 'Modèle absent du catalogue OpenRouter' : (modelIndex.get(v)?.name || '');
  }
}

async function loadModels() {
  try {
    const r = await fetch(settings.baseUrl.replace(/\/$/, '') + '/models');
    const j = await r.json();
    const list = (j.data || []).filter(m => !m.id.endsWith(':batch'));
    modelIndex = new Map(list.map(m => [m.id, m]));
    const dl = $('#models');
    dl.innerHTML = '';
    for (const m of list.sort((a, b) => a.id.localeCompare(b.id))) {
      const o = document.createElement('option');
      o.value = m.id;
      const p = m.pricing || {};
      const pin = Number(p.prompt) * 1e6, pout = Number(p.completion) * 1e6;
      o.label = `${m.name || m.id}${isFinite(pin) ? ` — $${pin.toFixed(2)}/$${pout.toFixed(2)} par M tokens` : ''}`;
      dl.appendChild(o);
    }
    $('#models-status').textContent = `${list.length} modèles au catalogue. Tapez pour filtrer (ex. « claude », « gpt-5 », « gemini »).`;
    validateModels();
  } catch (e) {
    $('#models-status').textContent = 'Catalogue indisponible : saisissez les identifiants à la main. (' + e.message + ')';
  }
}

async function checkKey() {
  const st = $('#key-status');
  if (!apiKey) { st.textContent = 'Aucune clé enregistrée.'; st.className = 'hint warn'; return; }
  st.textContent = 'Vérification de la clé…'; st.className = 'hint';
  try {
    const r = await fetch(settings.baseUrl.replace(/\/$/, '') + '/key', { headers: { Authorization: 'Bearer ' + apiKey } });
    if (!r.ok) throw new Error(r.status === 401 ? 'clé refusée (401)' : 'HTTP ' + r.status);
    const d = (await r.json()).data || {};
    const lim = d.limit == null ? 'sans limite' : `limite $${Number(d.limit).toFixed(2)}`;
    st.textContent = `Clé valide — utilisé : $${Number(d.usage || 0).toFixed(2)}, ${lim}.`;
    st.className = 'hint ok';
  } catch (e) {
    st.textContent = 'Clé non vérifiée : ' + e.message; st.className = 'hint warn';
  }
}

function updatePanelSummary() {
  const n = settings.frontier.filter(Boolean).length;
  const tools = [settings.webSearch && 'web', settings.sandbox && 'sandbox'].filter(Boolean).join(' + ') || 'sans outils';
  $('#panel-summary').textContent = `${n} modèles · synthèse ${short(settings.synthesizer)} · ${tools} · ${settings.rounds} relance(s)`;
}
const short = (id) => (id || '?').replace(/^~/, '').split('/').pop();

// ---------- rendering ----------

const thread = $('#thread');

function turnShell(turn) {
  $('#empty').hidden = true;
  const el = $('#tpl-turn').content.firstElementChild.cloneNode(true);
  el.dataset.id = turn.id || '';
  $('.q', el).innerHTML = md(turn.question);
  setTurnMeta(el, turn);
  thread.appendChild(el);
  return el;
}

function setTurnMeta(el, turn) {
  const s = turn.settings || settings;
  const bits = [`synthèse : ${esc(s.synthesizer)}`, s.webSearch ? 'web' : null, s.sandbox ? 'sandbox' : null];
  if (turn.cost) bits.push(`coût $${turn.cost.toFixed(4)}`);
  if (turn.startedAt && turn.endedAt) bits.push(`${Math.round((new Date(turn.endedAt) - new Date(turn.startedAt)) / 1000)} s`);
  $('.meta-line', el).innerHTML = bits.filter(Boolean).join(' · ');
}

function roundBox(turnEl, round) {
  let box = $(`.round[data-round="${round}"]`, turnEl);
  if (!box) {
    box = document.createElement('div');
    box.className = 'round';
    box.dataset.round = round;
    box.innerHTML = `<h3>Écarts — tour ${round}</h3><div class="analysis"></div><div class="cards"></div>`;
    $('.rounds', turnEl).appendChild(box);
  }
  return box;
}

function containerFor(turnEl, call) {
  if (call.phase === 'answer') return $('.panel .cards', turnEl);
  if (call.phase === 'final') return $('.final-body', turnEl);
  const box = roundBox(turnEl, call.round || 1);
  return call.phase === 'analysis' ? $('.analysis', box) : $('.cards', box);
}

function makeCard(container, call) {
  const card = document.createElement('div');
  card.className = `card phase-${call.phase} busy`;
  const title = call.phase === 'analysis' ? 'Analyse des divergences' : call.phase === 'final' ? '' : esc(call.model);
  card.innerHTML = `
    <header>${title ? `<span class="model" title="${esc(call.model)}">${title}</span>` : ''}<span class="status">en cours…</span>
      ${call.phase === 'answer' || call.phase === 'probe' ? '<button class="ghost small expand" type="button">Agrandir</button>' : ''}</header>
    ${call.phase === 'probe' && call.divergences ? `<div class="points">Points : ${call.divergences.map(esc).join(', ')}</div>` : ''}
    <div class="tools"></div>
    <div class="body md"></div>
    <div class="sources"></div>`;
  container.appendChild(card);
  const body = $('.body', card);
  const toolsEl = $('.tools', card);
  const exp = $('.expand', card);
  if (exp) exp.onclick = () => { card.classList.toggle('expanded'); exp.textContent = card.classList.contains('expanded') ? 'Réduire' : 'Agrandir'; };
  let buf = '';
  let pending = false;
  let finished = false;
  const toolEls = new Map();
  const render = () => {
    pending = false;
    if (finished && call.phase === 'analysis') return;
    if (call.phase === 'analysis') body.innerHTML = `<pre class="raw">${esc(buf)}</pre>`;
    else body.innerHTML = md(buf);
  };
  return {
    delta(t) { buf += t; if (!pending) { pending = true; requestAnimationFrame(render); } },
    item(item) {
      const key = item.id || item.call_id || Math.random();
      let el = toolEls.get(key);
      if (!el) { el = document.createElement('details'); el.className = 'tool'; toolsEl.appendChild(el); toolEls.set(key, el); }
      el.innerHTML = toolHtml(item);
    },
    meta() {},
    finish(c) {
      finished = true;
      card.classList.remove('busy');
      if (c.error) {
        card.classList.add('error');
        $('.status', card).textContent = 'erreur';
        body.innerHTML = `<p class="err">${esc(c.error)}</p>`;
        return;
      }
      buf = c.text || buf;
      if (call.phase !== 'analysis') render();
      else body.innerHTML = `<details class="rawbox"><summary>JSON brut</summary><pre class="raw">${esc(buf)}</pre></details>`;
      if (c.tools && c.tools.length) {
        toolsEl.innerHTML = '';
        for (const t of c.tools) { const d = document.createElement('details'); d.className = 'tool'; d.innerHTML = toolHtml(t); toolsEl.appendChild(d); }
      }
      const src = sourcesOf(c);
      $('.sources', card).innerHTML = src.length ? `<span>Sources</span><ol>${src.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`).join('')}</ol>` : '';
      const secs = c.startedAt && c.endedAt ? Math.round((new Date(c.endedAt) - new Date(c.startedAt)) / 1000) + ' s' : '';
      const u = c.usage || {};
      const tok = u.output_tokens ? `${u.input_tokens ?? '?'}→${u.output_tokens} tok` : '';
      const cost = costOf(u) ? `$${costOf(u).toFixed(4)}` : '';
      $('.status', card).textContent = [secs, tok, cost].filter(Boolean).join(' · ') || 'terminé';
    },
  };
}

function toolHtml(t) {
  const running = t.status && t.status !== 'completed' ? ' <em>(en cours)</em>' : '';
  if (/shell/.test(t.type)) {
    let args = t.arguments;
    if (typeof args === 'string') { try { args = JSON.parse(args); } catch { args = {}; } }
    const cmds = (t.action && t.action.commands) || (args && args.commands) || [];
    const outs = Array.isArray(t.output) ? t.output : [];
    return `<summary>⌘ sandbox : <code>${esc(cmds[0] || t.type)}</code>${cmds.length > 1 ? ` +${cmds.length - 1}` : ''}${running}</summary>
      <pre class="cmd">${esc(cmds.join('\n'))}</pre>
      ${outs.map(o => `${o.stdout ? `<pre class="out">${esc(o.stdout)}</pre>` : ''}${o.stderr ? `<pre class="out err">${esc(o.stderr)}</pre>` : ''}`).join('')}`;
  }
  if (/search|fetch/.test(t.type)) {
    const a = t.action || {};
    const q = a.query || (a.queries || []).join(' ; ') || a.url || t.query || '';
    return `<summary>🔎 ${esc(/fetch/.test(t.type) ? 'lecture web' : 'recherche web')}${q ? ' : ' + esc(q) : ''}${running}</summary><pre class="out">${esc(JSON.stringify(t, null, 2).slice(0, 4000))}</pre>`;
  }
  return `<summary>⚙ ${esc(t.type)}${running}</summary><pre class="out">${esc(JSON.stringify(t, null, 2).slice(0, 4000))}</pre>`;
}

function renderAnalysis(turnEl, a) {
  const box = roundBox(turnEl, a.round);
  let el = $('.analysis-view', box);
  if (!el) { el = document.createElement('div'); el.className = 'analysis-view'; $('.analysis', box).prepend(el); }
  el.innerHTML = `
    ${a.agreement ? `<p class="agree"><b>Consensus :</b> ${esc(a.agreement)}</p>` : ''}
    ${a.parseError ? '<p class="warn">Le synthétiseur n\'a pas renvoyé de JSON exploitable : pas de relance ce tour.</p>' : ''}
    ${a.divergences.length ? `<ul class="divs">${a.divergences.map(d => `
      <li><b>${esc(d.id)} — ${esc(d.topic)}</b>
        <ul>${Object.entries(d.positions || {}).map(([m, p]) => `<li><span class="model">${esc(short(m))}</span> ${esc(p)}</li>`).join('')}</ul>
        <p class="ask">→ ${esc(d.question)}</p></li>`).join('')}</ul>` : (a.parseError ? '' : '<p>Aucune divergence substantielle.</p>')}`;
}

function renderStaticTurn(turn) {
  const el = turnShell(turn);
  for (const c of turn.calls) {
    makeCard(containerFor(el, c), c).finish(c);
  }
  for (const a of turn.analyses || []) renderAnalysis(el, a);
  if (!turn.final) {
    const p = document.createElement('p'); p.className = 'err';
    p.textContent = 'Synthèse non produite' + (turn.error ? ' : ' + turn.error : '.');
    $('.final-body', el).appendChild(p);
  } else {
    $('.final', el).classList.add('done');
  }
  return el;
}

function renderAll() {
  $$('.turn', thread).forEach(e => e.remove());
  $('#empty').hidden = conv.turns.length > 0;
  conv.turns.forEach(renderStaticTurn);
}

// ---------- asking ----------

async function ask(question) {
  if (!apiKey) { fillSettingsForm(); dlg.showModal(); toast('Entrez d\'abord votre clé OpenRouter.'); return; }
  if (settings.frontier.filter(Boolean).length < 2) { fillSettingsForm(); dlg.showModal(); toast('Choisissez au moins deux modèles frontière.'); return; }
  setBusy(true);
  controller = new AbortController();
  const live = { id: 'live', question, settings, calls: [] };
  const el = turnShell(live);
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const cards = new Map();
  try {
    const turn = await runTurn({
      settings, apiKey, turns: conv.turns, question, signal: controller.signal,
      hooks: {
        beginCall(call) { const c = makeCard(containerFor(el, call), call); cards.set(call.id, c); return c; },
        endCall(call) { cards.get(call.id)?.finish(call); },
        analysis(a) { renderAnalysis(el, a); },
      },
    });
    if (!conv.title) conv.title = question.slice(0, 80);
    conv.turns.push(turn);
    saveConv();
    el.dataset.id = turn.id;
    setTurnMeta(el, turn);
    if (turn.final) $('.final', el).classList.add('done');
    else { const p = document.createElement('p'); p.className = 'err'; p.textContent = 'Synthèse non produite : ' + (turn.error || ''); $('.final-body', el).appendChild(p); }
    $('.final', el).scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    const p = document.createElement('p'); p.className = 'err'; p.textContent = e.message;
    $('.final-body', el).appendChild(p);
    el.classList.add('failed');
  } finally {
    setBusy(false);
    controller = null;
  }
}

function setBusy(b) {
  $('#btn-ask').disabled = b;
  $('#btn-stop').hidden = !b;
  $('#question').disabled = b;
  document.body.classList.toggle('busy', b);
}

// ---------- export / import ----------

function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const stamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 5000);
}

// ---------- wiring ----------

$('#btn-settings').onclick = () => { fillSettingsForm(); checkKey(); dlg.showModal(); };
$('#toggle-key').onclick = () => {
  const i = $('#api-key'); i.type = i.type === 'password' ? 'text' : 'password';
  $('#toggle-key').textContent = i.type === 'password' ? 'Afficher' : 'Masquer';
};
$('#settings-form').addEventListener('submit', (e) => {
  if (e.submitter && e.submitter.value === 'save') readSettingsForm();
});
$('#settings-form').addEventListener('input', (e) => { if (e.target.matches('#synthesizer, .fm')) validateModels(); });

$('#ask-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#question').value.trim();
  if (!q || controller) return;
  $('#question').value = '';
  ask(q);
});
$('#question').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); $('#ask-form').requestSubmit(); }
});
$('#btn-stop').onclick = () => controller && controller.abort();

$('#btn-new').onclick = () => {
  if (controller) return;
  if (conv.turns.length && !confirm('Effacer le dialogue en cours ? (exportez-le d\'abord si besoin)')) return;
  conv = newConv(); saveConv(); renderAll();
};
$('#btn-export-md').onclick = () => {
  if (!conv.turns.length) return toast('Rien à exporter.');
  download(`hardproblem-${stamp()}.md`, toMarkdown(conv), 'text/markdown;charset=utf-8');
};
$('#btn-export-json').onclick = () => {
  if (!conv.turns.length) return toast('Rien à exporter.');
  download(`hardproblem-${stamp()}.json`, JSON.stringify(conv, null, 2), 'application/json');
};
$('#btn-import').onclick = () => !controller && $('#file-import').click();
$('#file-import').onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    const c = JSON.parse(await f.text());
    if (!c || !Array.isArray(c.turns)) throw new Error('format inattendu (pas de champ "turns")');
    conv = c; saveConv(); renderAll();
    toast(`Dialogue importé : ${c.turns.length} tour(s). Vous pouvez continuer.`);
  } catch (err) { toast('Import impossible : ' + err.message); }
};

updatePanelSummary();
renderAll();
loadModels();
if (!apiKey) { fillSettingsForm(); dlg.showModal(); }
