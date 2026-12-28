// Run with: node test.js
const A = require('assert'), P = require('./plan.js'), E = require('./engine.js'), { QUIZ, Quiz } = require('./quiz.js'), e = E.make(P);
const n = Object.keys(e.byId).length, b = e.build({}, {}, P.START), study = i => P.TRACKS[e.byId[i].track];
A.equal(Object.values(b.days).flat().length, n); A.equal(new Set(Object.values(b.days).flat()).size, n);
// Following the plan leaves the future unchanged
let d = {}, t = P.START; for (let i = 0; i < 5; i++) { b.days[t].forEach(x => d[x] = t); t = E.add(t, 1); }
A.deepEqual(e.build(d, {}, t).days, b.days);
// One missed task comes first the next day
const one = {}; b.days[P.START].slice(1).forEach(x => one[x] = P.START);
const c = e.build(one, {}, E.add(P.START, 1)); A.equal(c.days[c.today][0], b.days[P.START][0]);
// Working ahead brings the finish forward or keeps it, never later
const ahead = {}; Object.keys(b.days).sort().slice(0, 6).forEach(k => b.days[k].forEach(x => ahead[x] = P.START));
A(e.build(ahead, {}, P.START).end < b.end);
A.equal((e.build({}, { '2026-12-30': 'off' }, P.START).days['2026-12-30'] || []).length, 0);
// Random ticking: nothing is lost and no day is overloaded
for (let s = 0; s < 40; s++) { const done = {}; let k = P.START, r;
  for (let i = 0; i < 45; i++) { r = e.build(done, {}, k); A(r.days[k].filter(study).reduce((a, x) => a + e.byId[x].min, 0) <= (E.weekend(k) ? 250 : 130)); r.days[k].forEach(x => { if (!done[x] && Math.random() < .6) done[x] = k; }); k = E.add(k, 1); }
  r = e.build(done, {}, k); A.equal(new Set([...Object.keys(done), ...Object.keys(r.days).filter(x => x >= k).flatMap(x => r.days[x])]).size, n); }
// Questions are well formed and belong to real tasks
for (const [id, qs] of Object.entries(QUIZ)) { A(e.byId[id], id); for (const q of qs) { A.equal(q.length, 5, id); A.equal(new Set(q).size, 5, id); } }
console.log('questions', Object.values(QUIZ).flat().length, 'tasks without one', Object.keys(e.byId).filter(i => !QUIZ[i] && e.byId[i].track !== 'art').join(' ') || 'none');
// Test dates
const due = (k, T = {}) => Quiz.due(k, T, P.START, E.add);
A.equal(due('2027-01-10').due, null); A.equal(due('2027-01-11').due, '2027-01-11'); A.equal(due('2027-01-20').due, '2027-01-11');
A.equal(due('2027-01-20', { '2027-01-11': { w: [] } }).due, null); A.equal(due('2027-01-26', { '2027-01-11': { w: [] } }).due, '2027-01-26'); A.equal(due('2027-01-28').due, '2027-01-26');
// Only finished work is tested, mistakes return, every subject appears
const full = {}; Object.keys(b.days).filter(k => k <= '2027-01-11').forEach(k => b.days[k].forEach(x => full[x] = k));
const tr = i => e.byId[i].track, p = Quiz.pick(full, {}, 'x', tr);
A.equal(p.length, 20); A.equal(new Set(p).size, 20); A(p.every(q => full[q.split('.')[0]] && Quiz.get(q))); A.equal(new Set(p.map(q => tr(q.split('.')[0]))).size, 8);
A.deepEqual(p, Quiz.pick(full, {}, 'x', tr)); A(Quiz.pick(full, { '2027-01-11': { w: ['sd1.0', 'dm1.1'] } }, 'y', tr).includes('dm1.1'));
A.equal(Quiz.pick({}, {}, 'x', tr).length, 0);
const at = [0, 0, 0, 0]; for (const q of Object.keys(QUIZ)) at[Quiz.options(q + '.0', 's').indexOf(1)]++; console.log('right answer position', at.join(' ')); A(Math.min(...at) > 15);
console.log('all checks passed; month ends', b.end);
