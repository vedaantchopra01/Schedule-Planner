// Scheduler. The whole calendar is worked out from what is ticked, so a missed task re-plans everything after it.
const Engine = (() => {
  const pad = n => String(n).padStart(2, '0');
  const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const date = k => { const [a, b, c] = k.split('-').map(Number); return new Date(a, b - 1, c); };
  const add = (k, n) => { const d = date(k); d.setDate(d.getDate() + n); return key(d); };
  const weekend = k => [0, 6].includes(date(k).getDay());
  const CAP = { weekday: 130, weekend: 250, light: 45 }; // study minutes, on top of about 35 for DSA

  function make({ START, TRACKS, DSA, ARTICLES }) {
    const byId = {}, ids = Object.keys(TRACKS), total = {};
    const reg = (t, tr) => byId[t[0]] = { id: t[0], title: t[1], note: t[2], min: t[3], links: t[4], track: tr };
    for (const k of ids) { total[k] = 0; TRACKS[k].tasks.forEach(t => { reg(t, k); total[k] += t[3]; }); }
    DSA.forEach(t => reg(t, 'dsa')); ARTICLES.forEach(t => reg(t, 'art'));

    // One day's list, given everything finished before it and whatever was missed.
    function day(k, done, carry, mode) {
      if (mode === 'off') return [];
      const cap = mode === 'light' ? CAP.light : weekend(k) ? CAP.weekend : CAP.weekday;
      const per = weekend(k) ? 2 : 1, list = [], n = {}; let used = 0;
      const put = id => { list.push(id); used += byId[id].min; n[byId[id].track] = (n[byId[id].track] || 0) + 1; };
      for (const id of carry) if (!done.has(id) && used + byId[id].min <= cap) put(id);
      for (;;) {
        let best = null, low = 2;
        for (const t of ids) {
          if ((n[t] || 0) >= per) continue;
          let got = 0, next = null;
          for (const [id, , , m] of TRACKS[t].tasks) if (done.has(id) || list.includes(id)) got += m; else next = next || id;
          if (!next || used + byId[next].min > cap) continue;
          if (got / total[t] < low) { low = got / total[t]; best = next; }
        }
        if (!best) break; put(best);
      }
      for (const set of [DSA, ARTICLES]) { const t = set.find(x => !done.has(x[0])); if (t) list.push(t[0]); }
      return list;
    }

    // done: {taskId: 'YYYY-MM-DD'}, modes: {'YYYY-MM-DD': 'light'|'off'}
    function build(done, modes, today) {
      if (today < START) today = START;
      const days = {}, moved = new Set(); let carry = [], k = START;
      const all = Object.keys(byId);
      for (; k <= today; k = add(k, 1)) {
        const before = new Set(all.filter(i => done[i] && done[i] < k));
        const list = day(k, before, carry, modes[k]);
        for (const i of all) if (done[i] === k && !list.includes(i)) list.push(i);
        days[k] = list;
        if (k < today) {
          const miss = [...carry, ...list].filter((i, x, a) => a.indexOf(i) === x && !(done[i] && done[i] <= k));
          miss.forEach(i => moved.add(i));
          carry = miss.filter(i => TRACKS[byId[i].track]);
        }
      }
      const sim = new Set([...all.filter(i => done[i]), ...days[today]]);
      // Missed work that did not fit today stays at the front of the queue.
      for (let g = 0; g < 500 && sim.size < all.length; g++, k = add(k, 1)) {
        days[k] = day(k, sim, carry, modes[k]); days[k].forEach(i => sim.add(i));
      }
      const last = Object.keys(days).filter(d => days[d].length).sort().pop() || today;
      return { days, today, end: last, moved: [...moved].filter(i => !done[i]) };
    }
    return { build, byId, baseline: () => build({}, {}, START).end };
  }
  return { make, key, date, add, weekend };
})();
if (typeof module !== 'undefined') module.exports = Engine;
