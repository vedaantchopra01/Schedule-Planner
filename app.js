{
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), $ = i => document.getElementById(i);
const E = Engine.make({ START, TRACKS, DSA, ARTICLES }), base = E.baseline(), LS = 'planner-v1', DRAFT = 'planner-test';
const VIEWS = ['today', 'month', 'tests', 'library', 'year'], isDate = v => /^\d{4}-\d\d-\d\d$/.test(v);
let done = {}, modes = {}, tests = {}, col = null, ready = false, asked = null, view = 'today', sel = null, S, D, quiz = null, backup = false;
const open = {}; // tasks the person has opened or closed by hand
const now = () => { const k = Engine.key(new Date()); return k < START ? START : k; };
const fmt = (k, o) => Engine.date(k).toLocaleDateString('en-GB', o || { weekday: 'long', day: 'numeric', month: 'long' });
const short = k => fmt(k, { day: 'numeric', month: 'short' });
const gap = (a, b) => Math.round((Engine.date(a) - Engine.date(b)) / 864e5);
const count = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const track = id => E.byId[id].track, name = t => t === 'dsa' ? 'DSA' : t === 'art' ? 'Article' : TRACKS[t].name;
const say = t => $('status').textContent = t;
const links = t => `<div class="links">${t.links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join('')}</div>`;
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); return true; } catch { return false; } } };
// Accept only values this page could have written.
function clean(o) {
  const r = { done: {}, modes: {}, tests: {} }, each = (x, f) => Object.entries(x && typeof x === 'object' ? x : {}).forEach(f);
  each(o?.done, ([k, v]) => { if (E.byId[k] && isDate(v)) r.done[k] = v; });
  each(o?.modes, ([k, v]) => { if (isDate(k) && ['light', 'off'].includes(v)) r.modes[k] = v; });
  each(o?.tests, ([k, v]) => { if (isDate(k) && Number.isInteger(v?.s) && Number.isInteger(v?.n) && v.n > 0 && Array.isArray(v.w)) r.tests[k] = { d: isDate(v.d) ? v.d : k, s: v.s, n: v.n, w: v.w.filter(q => typeof q === 'string' && Quiz.get(q)) }; });
  return r;
}

function item(id, k, first) {
  const t = E.byId[id], d = done[id], side = t.track === 'art' ? t.note : name(t.track) + (t.track === 'dsa' ? ', ' + t.note.toLowerCase() : '');
  return `<li class="task ${d ? 'done' : ''}"><input type="checkbox" id="c-${id}" aria-label="${esc(t.title)}" data-id="${id}" data-k="${k}" ${d ? 'checked' : ''} ${ready ? '' : 'disabled'}>
  <details data-open="${id}" ${open[id] ?? first ? 'open' : ''}><summary id="s-${id}"><b>${esc(t.title)}</b><span>${esc(side)}${S.moved.includes(id) ? ', <span class="hot">moved forward</span>' : ''}${d && d !== k ? ', done ' + short(d) : ''}</span></summary>
  <div class="in">${t.track === 'dsa' || t.track === 'art' ? '' : `<p>${esc(t.note)}</p>`}${links(t)}</div></details></li>`;
}
function dayView() {
  const k = sel || S.today, list = S.days[k] || [], study = list.filter(i => TRACKS[track(i)]), rest = list.filter(i => !TRACKS[track(i)]);
  const m = S.moved.length, slip = gap(S.end, base), past = k < S.today, mode = modes[k] || 'normal', first = list.find(i => !done[i]), all = list.length && !first;
  const notes = [];
  if (D.due && !past) notes.push(`<div class="note"><p><b>Your 15-day test is ready.</b> It covers what you have finished so far.</p><button class="main" id="goTest">Take the test</button></div>`);
  if (m && !past) notes.push(`<div class="note"><p><b class="hot">${count(m, 'missed task')} moved forward.</b> ${slip > 0 ? `The month now ends on ${short(S.end)}, ${count(slip, 'day')} later.` : 'You can still finish on time.'}</p></div>`);
  if (all && k === S.today && S.end > S.today) notes.push(`<div class="note"><p><b>Today is done.</b> Rest, or get ahead and the month will finish sooner.</p><button id="next">Open tomorrow</button></div>`);
  return `${notes.join('')}<div class="bar"><button id="prev" ${k <= START ? 'disabled' : ''}>Previous</button><button id="nextDay">Next</button>${k !== S.today ? '<button id="now">Today</button>' : ''}
  ${past ? '' : `<label for="mode">Day type <select id="mode" ${ready ? '' : 'disabled'}>${[['normal', 'Normal'], ['light', 'Light'], ['off', 'Day off']].map(o => `<option value="${o[0]}" ${o[0] === mode ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></label>`}</div>
  <h2>Study</h2><ul>${study.map(i => item(i, k, i === first)).join('') || `<li class="mute">${mode === 'off' ? 'Day off. Everything has shifted forward.' : 'Nothing to study. Catch up or rest.'}</li>`}</ul>
  ${rest.length ? `<h2>LeetCode and a break read</h2><ul>${rest.map(i => item(i, k, i === first)).join('')}</ul>` : ''}`;
}
function monthView() {
  const last = [S.end, S.today].sort().pop(), ks = []; for (let k = START; k <= last; k = Engine.add(k, 1)) ks.push(k);
  const pad = (Engine.date(START).getDay() + 6) % 7, isTest = k => (gap(k, START) + 1) % Quiz.EVERY === 0;
  return `<p class="mute">Each dot is a task. Filled is done, pink was missed that day, and a pink outline marks a test day.</p>
  <h2>${short(START)} to ${short(last)}</h2><div class="month">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<small>${d}</small>`).join('')}${'<span></span>'.repeat(pad)}${ks.map(k => {
    const l = S.days[k] || [], n = l.filter(i => done[i]).length;
    return `<button data-day="${k}" class="${k === S.today ? 't' : isTest(k) ? 'test' : ''}" aria-label="${fmt(k)}, ${n} of ${l.length} done${isTest(k) ? ', test day' : ''}">${Engine.date(k).getDate()}<span class="dots">${l.map(i => `<i class="${done[i] && !(k < S.today && done[i] > k) ? 'd' : k < S.today ? 'm' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>
  <h2>Progress</h2><div class="prog">${[...Object.keys(TRACKS), 'dsa', 'art'].map(t => { const a = Object.keys(E.byId).filter(x => track(x) === t), n = a.filter(x => done[x]).length; return `<span>${name(t)}</span><span>${n} of ${a.length}</span><div class="track"><b style="width:${n / a.length * 100}%"></b></div>`; }).join('')}</div>`;
}
const fold = (t, html) => `<details><summary>${esc(t)}</summary><div class="in">${html}</div></details>`;
const libView = () => `<div class="lib">${LIBRARY.map(([n, d, l, b]) => fold(n, `<p>${esc(d)}</p><ul>${l.map(x => `<li><a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a></li>`).join('')}</ul>${b ? `<p>${esc(b)}</p>` : ''}`)).join('')}</div>`;
const yearView = () => `<p class="mute">January is planned day by day. Later months are goals until you reach them. Exam timing in May is a guess.</p><div class="lib">${YEAR.map(([m, f, l]) => fold(m + ': ' + f, `<ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`)).join('')}</div>`;

// ---- Tests ----
function begin(due) {
  const old = store.get(DRAFT), seed = due || 'practice' + Date.now();
  if (due && old?.due === due && Array.isArray(old.qs) && old.qs.length && old.qs.every(q => typeof q === 'string' && Quiz.get(q))) quiz = { due, seed, qs: old.qs, ans: old.ans || {}, i: Math.min(old.i | 0, old.qs.length - 1) };
  else quiz = { due, seed, qs: Quiz.pick(done, tests, seed, track), ans: {}, i: 0 };
  draft(); view = 'tests'; if (location.hash !== '#tests') location.hash = 'tests'; render(); scrollTo(0, 0);
}
const draft = () => { if (quiz?.due) store.set(DRAFT, quiz.over ? null : quiz); };
function finish() {
  const w = quiz.qs.filter(q => quiz.ans[q] !== 1); quiz.over = true; quiz.w = w; draft();
  if (quiz.due) { tests[quiz.due] = { d: now(), s: quiz.qs.length - w.length, n: quiz.qs.length, w }; save('q_' + quiz.due, tests[quiz.due]); }
  render(); scrollTo(0, 0);
}
function testView() {
  if (quiz?.over) {
    const n = quiz.qs.length, s = n - quiz.w.length;
    return `<p class="score">${s}<span class="mute"> / ${n}</span></p><p class="mute">${quiz.w.length ? 'Revise these. They will come back in your next test.' : 'Every answer right.'}</p>
    ${quiz.w.map(q => { const t = E.byId[q.split('.')[0]], x = Quiz.get(q), a = quiz.ans[q]; return `<div class="wrong"><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p><p class="hot">${a ? 'You chose: ' + esc(x[a]) : 'You skipped this'}</p><p class="mute">Revise: ${esc(t.title)}</p>${links(t)}</div>`; }).join('')}
    <div class="foot"><button class="main" id="close">Finish</button></div>`;
  }
  if (quiz) {
    const q = quiz.qs[quiz.i], x = Quiz.get(q), a = quiz.ans[q], end = quiz.i === quiz.qs.length - 1, left = quiz.qs.filter(z => !quiz.ans[z]).length;
    return `<p class="mute">${name(track(q.split('.')[0]))}</p><p class="q" id="q" tabindex="-1">${esc(x[0])}</p>
    ${Quiz.options(q, quiz.seed).map(o => `<button class="opt" id="o${o}" data-o="${o}" aria-pressed="${a === o}">${esc(x[o])}</button>`).join('')}
    <div class="foot"><button id="back" ${quiz.i ? '' : 'disabled'}>Back</button><button id="later">Leave for now</button><button class="main" id="${end ? 'submit' : 'fwd'}">${end ? 'See my score' : a ? 'Next' : 'Skip'}</button></div>
    ${end && left ? `<p class="mute" style="margin-top:14px">${count(left, 'question')} not answered yet. Skipped questions count as wrong.</p>` : ''}`;
  }
  const pool = Quiz.pick(done, tests, 'n', track).length, past = Object.keys(tests).sort().reverse();
  return `${D.due ? `<div class="note"><p><b>Your 15-day test is ready.</b> ${count(pool, 'question')} on ${count(Object.keys(done).filter(i => track(i) !== 'art').length, 'finished task')}.</p><button class="main" id="goTest">Start</button></div>` : ''}
  <p class="mute">Every 15 days a test opens by itself, with up to 20 questions on everything you have finished. Mistakes come back in the next one.</p>
  <h2>Next test</h2><p>${fmt(D.next)}</p><div class="foot"><button id="practice" ${pool ? '' : 'disabled'}>Practice now</button></div>${pool ? '' : '<p class="mute" style="margin-top:8px">Finish a task first to unlock practice.</p>'}
  <h2>Past scores</h2>${past.map(k => `<div class="prog"><span>${short(k)}</span><span>${tests[k].s} of ${tests[k].n}</span><div class="track"><b style="width:${tests[k].s / tests[k].n * 100}%"></b></div></div>`).join('') || '<p class="mute">None yet.</p>'}
  ${ready && !col ? `<h2>Backup</h2><p class="mute">Your ticks live in this browser. Copy this text to move them to another device.</p>${backup ? `<label for="data" class="mute">Copy this, or paste a backup and restore it.</label><textarea id="data" spellcheck="false">${esc(JSON.stringify({ done, modes, tests }))}</textarea><div class="foot" style="margin-top:0"><button id="restore">Restore from text</button></div>` : '<div class="foot"><button id="showBackup">Show backup</button></div>'}` : ''}`;
}

function render() {
  const t = now(); S = E.build(done, modes, t); D = Quiz.due(t, tests, START, Engine.add);
  if (D.due && !Quiz.pick(done, tests, 'n', track).length) D.due = null; // nothing finished yet, nothing to test
  const f = document.activeElement?.id, k = sel || S.today, l = S.days[k] || [], n = l.filter(i => done[i]).length, total = Object.keys(E.byId).length, got = Object.keys(done).length;
  const taking = view === 'tests' && quiz;
  $('h').textContent = taking ? (quiz.over ? 'Your score' : quiz.due ? '15-day test' : 'Practice') : { today: k === S.today ? 'Today' : fmt(k), month: 'Month', tests: 'Tests', library: 'Library', year: '2027' }[view];
  $('sub').textContent = taking ? (quiz.over ? '' : `Question ${quiz.i + 1} of ${quiz.qs.length}`) : view === 'today' ? `${k === S.today ? fmt(k) + '. ' : ''}${n} of ${l.length} done. Month ends ${short(S.end)}.` : view === 'month' ? `${got} of ${total} tasks done. Ends ${short(S.end)}.` : view === 'library' ? 'Playlists, books and blogs.' : '';
  $('fill').style.width = (taking ? (quiz.over ? 100 : (quiz.i + 1) / quiz.qs.length * 100) : view === 'today' ? (l.length ? n / l.length * 100 : 0) : got / total * 100) + '%';
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const opened = view === 'library' || view === 'year' ? [...document.querySelectorAll('.lib details')].map(d => d.open) : [], same = $('app').dataset.v === view, typed = $('data')?.value;
  $('app').innerHTML = { today: dayView, month: monthView, tests: testView, library: libView, year: yearView }[view]();
  if (same) document.querySelectorAll('.lib details').forEach((d, i) => d.open = opened[i]);
  if (same && typed != null && f === 'data' && $('data')) $('data').value = typed;
  $('app').dataset.v = view;
  if (f) $(f)?.focus({ preventScroll: true });
}
// Open a due test by itself, once per visit. "Leave for now" keeps the reminder on the Day page.
function prompt() { if (ready && D.due && asked !== D.due && !quiz) { asked = D.due; begin(D.due); } }

const chain = {};
function save(id, body) { // one write at a time per item
  if (!col) return say(store.set(LS, { done, modes, tests }) ? 'Saved' : 'Not saved: storage is blocked');
  say('Saving…');
  chain[id] = (chain[id] || Promise.resolve()).then(() => body ? col.doc(id).set(body) : col.doc(id).delete()).then(() => say('Saved'), () => say('Could not save. Check your connection and try again.'));
}
$('app').addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.id) { const id = t.dataset.id; if (t.checked) done[id] = t.dataset.k < now() ? t.dataset.k : now(); else delete done[id]; delete open[id]; save('t_' + id, done[id] && { d: done[id] }); render(); }
  if (t.id === 'mode') { const k = sel || S.today; if (t.value === 'normal') delete modes[k]; else modes[k] = t.value; save('m_' + k, modes[k] && { m: modes[k] }); render(); }
});
const press = {
  prev: () => sel = Engine.add(sel || S.today, -1), nextDay: () => sel = Engine.add(sel || S.today, 1), next: () => { sel = Engine.add(S.today, 1); scrollTo(0, 0); }, now: () => sel = null,
  goTest: () => begin(D.due), practice: () => begin(null), submit: finish,
  back: () => { quiz.i--; draft(); }, fwd: () => { quiz.i++; draft(); }, later: () => { draft(); quiz = null; location.hash = 'today'; }, close: () => { quiz = null; },
  showBackup: () => backup = true,
  restore: () => { let o; try { o = JSON.parse($('data').value); } catch {} if (!o?.done) return say('That text is not a planner backup'); ({ done, modes, tests } = clean(o)); backup = false; save(); }
};
$('app').addEventListener('click', e => {
  const b = e.target.closest('button'), s = e.target.closest('summary');
  if (s && s.parentNode.dataset.open) open[s.parentNode.dataset.open] = !s.parentNode.open;
  if (!b) return;
  if (b.dataset.day) { sel = b.dataset.day; location.hash = 'today'; scrollTo(0, 0); }
  else if (b.dataset.o) { quiz.ans[quiz.qs[quiz.i]] = +b.dataset.o; draft(); }
  else press[b.id]?.();
  if (sel === S.today) sel = null;
  if (!['goTest', 'practice', 'submit'].includes(b.id)) render();
  if (['fwd', 'back'].includes(b.id)) $('q')?.focus();
});
const route = () => { const h = location.hash.slice(1); view = VIEWS.includes(h) ? h : 'today'; render(); };
addEventListener('hashchange', route);
let shown = now(); const tick = () => { if (now() !== shown) { shown = now(); render(); prompt(); } }; // a new day re-plans by itself
addEventListener('visibilitychange', tick); setInterval(tick, 60000);
addEventListener('storage', e => { if (e.key === LS && !col && ready) { ({ done, modes, tests } = clean(store.get(LS))); render(); } }); // other open tabs

function local() { ({ done, modes, tests } = clean(store.get(LS))); ready = true; say('Saved in this browser'); render(); prompt(); }
async function start() {
  if (!window.claude?.use) return local(); // plain website
  const db = await claude.use('db'), user = db && await claude.use('user'), id = user && await user.id();
  if (!id) return local();
  col = db.collection('data/users/' + id);
  const slow = setTimeout(() => { if (!ready) say('Still loading. Check your connection.'); }, 10000);
  col.onSnapshot(q => {
    const o = { done: {}, modes: {}, tests: {} };
    for (const s of q.docs) { const v = s.data() || {}, n = s.id.slice(2), p = s.id.slice(0, 2); if (p === 't_') o.done[n] = v.d; if (p === 'm_') o.modes[n] = v.m; if (p === 'q_') o.tests[n] = v; }
    ({ done, modes, tests } = clean(o));
    if (!q.metadata.fromCache) { if (!ready) say('Synced'); ready = true; clearTimeout(slow); }
    render(); prompt();
  }, () => { clearTimeout(slow); col = null; local(); });
}
route(); start().catch(local);
}
