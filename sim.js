// Hundstjärnan draw simulator. Plain script: sets globalThis.HundSim. Pure functions, seeded RNG.
(function () {
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function pickWeighted(list, w, r) {
    const tot = list.reduce((s, x) => s + w(x), 0); let u = r() * tot;
    for (const x of list) { u -= w(x); if (u <= 0) return x; }
    return list[list.length - 1];
  }
  const assocsOf = e => e.teams.map(t => t.assoc);
  function clash(a, b, forbidden) {
    const A = assocsOf(a), B = assocsOf(b);
    if (A.some(x => B.includes(x))) return true;
    return forbidden.some(([x, y]) => (A.includes(x) && B.includes(y)) || (A.includes(y) && B.includes(x)));
  }
  // Pair seeded with unseeded entries at random, respecting forbidden clashes (retry on dead end).
  function pairUp(seeded, unseeded, forbidden, r) {
    for (let tries = 0; tries < 200; tries++) {
      const pool = shuffle(seeded, r), out = []; let ok = true;
      for (const u of shuffle(unseeded, r)) {
        const i = pool.findIndex(s => !clash(s, u, forbidden));
        if (i < 0) { ok = false; break; }
        out.push([pool.splice(i, 1)[0], u]);
      }
      if (ok) return out;
    }
    throw new Error('no legal pairing');
  }
  const strength = (t, cfg) => t.id === cfg.sirius.id ? cfg.sirius.strength : t.coef;
  function beats(a, b, cfg, r) { const k = 0.8, sa = strength(a, cfg) ** k, sb = strength(b, cfg) ** k; return r() < sa / (sa + sb) ? a : b; }
  const entry = teams => ({ teams, coef: Math.max(...teams.map(t => t.coef)) });

  // Choose one champion per association (weighted by title odds) and add Sirius.
  function champions(cfg, clubs, r) {
    const byAssoc = {};
    for (const c of clubs) (byAssoc[c.assoc] = byAssoc[c.assoc] || []).push(c);
    const pick = a => {
      const l = byAssoc[a]; if (!l) return null;
      const q = l.filter(c => c.status === 'qualified');
      return q.length ? q[Math.floor(r() * q.length)] : pickWeighted(l, c => c.titleP ?? cfg.oddsWeight[c.odds] ?? 0.1, r);
    };
    const sirius = { id: cfg.sirius.id, name: cfg.sirius.name, assoc: 'Sweden', coef: cfg.sirius.coef };
    return rebalance({
      q2: [sirius, ...cfg.q2.directAssocs.map(pick).filter(Boolean)],
      q1: cfg.q2.q1Assocs.map(pick).filter(Boolean),
      po: cfg.q2.poAssocs.map(pick).filter(Boolean),
      sirius
    }, cfg.rebalance, r);
  }
  // When the Champions League winners also qualify through their league, their spare place goes to the champion with the
  // highest coefficient in the champions path (never one from Q1: those are all ranked too low). The gap is filled from the
  // round below, so two Q1 clubs start in Q2 instead. Coefficients at season's end are uncertain, hence the spread.
  function rebalance(ch, c, r) {
    if (!c || r() >= c.chance) return ch;
    const end = new Map([...ch.q2, ...ch.po].map(t => [t, (c.projected[t.id] ?? t.coef) + c.sd * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())]));
    const best = (l, v) => l.reduce((a, b) => v(b) > v(a) ? b : a), move = (from, to, t) => { from.splice(from.indexOf(t), 1); if (to) to.push(t); };
    const up = best([...ch.q2, ...ch.po], t => end.get(t));
    if (ch.po.includes(up)) { move(ch.po, null, up); move(ch.q2, ch.po, best(ch.q2, t => end.get(t))); } else move(ch.q2, null, up);
    for (let i = 0; i < 2; i++) move(ch.q1, ch.q2, best(ch.q1, t => t.coef));
    return { ...ch, up };
  }
  function splitSeed(entries, n, r) {
    const sorted = shuffle(entries, r).sort((a, b) => b.coef - a.coef);
    return [sorted.slice(0, n), sorted.slice(n)];
  }
  // One Q2 champions-path draw, as UEFA runs it on draw day (Q1 still unplayed).
  function drawQ2(cfg, clubs, seed) {
    const r = rng(seed), f = cfg.forbidden, ch = champions(cfg, clubs, r);
    const [s1, u1] = splitSeed(ch.q1.map(t => entry([t])), ch.q1.length / 2, r);
    const q1ties = pairUp(s1, u1, f, r).map(([a, b]) => entry([...a.teams, ...b.teams]));
    const all = [...ch.q2.map(t => entry([t])), ...q1ties];
    const nSeed = all.length / 2, [seeded, unseeded] = splitSeed(all, nSeed, r);
    const G = cfg.q2.groups, per = nSeed / G, sh = shuffle(seeded, r), uh = shuffle(unseeded, r);
    let pairs = [];
    for (let g = 0; g < G; g++) pairs = pairs.concat(pairUp(sh.slice(g * per, g * per + per), uh.slice(g * per, g * per + per), f, r));
    const mine = pairs.find(p => p.some(e => e.teams[0].id === cfg.sirius.id));
    const me = mine.find(e => e.teams[0].id === cfg.sirius.id), opp = mine.find(e => e !== me);
    const oppClub = opp.teams.length > 1 ? beats(opp.teams[0], opp.teams[1], cfg, r) : opp.teams[0];
    return { seed, r, ch, pairs, q1ties, siriusSeeded: seeded.includes(me), oppEntry: opp, opp: oppClub };
  }
  // A whole summer: the draw above, then a simplified walk through the next rounds.
  function road(cfg, clubs, seed) {
    const d = drawQ2(cfg, clubs, seed), r = d.r, S = d.ch.sirius, steps = [];
    const resolve = e => e.teams.length > 1 ? beats(e.teams[0], e.teams[1], cfg, r) : e.teams[0];
    const ties = d.pairs.map(([a, b]) => [resolve(a), resolve(b)]);
    const q1Losers = d.q1ties.map(e => e.teams).flat().filter(t => !ties.flat().includes(t));
    const play = (round, opp) => { const won = beats(S, opp, cfg, r) === S; steps.push({ round, opp, won }); return won; };
    const others = arr => arr.filter(t => t.id !== S.id);
    let won = play('Q2', d.opp);
    const q2W = [], q2L = [];
    for (const [a, b] of ties) { if (a.id === S.id || b.id === S.id) continue; const w = beats(a, b, cfg, r); q2W.push(w); q2L.push(w === a ? b : a); }
    const any = l => l[Math.floor(r() * l.length)];
    let end;
    if (won) {
      if (play('Q3', any(q2W))) end = play('PO', any([...q2W, ...d.ch.po].filter(t => t !== steps[1].opp))) ? 'CL-LP' : 'EL-LP';
      else end = play('ELPO', any(q2L)) ? 'EL-LP' : 'CL-LPC';
    } else {
      if (play('ELQ3', any(q2L))) end = play('ELPO', any(q2W)) ? 'EL-LP' : 'CL-LPC';
      else end = play('ECLPO', any([...q2L, ...q1Losers].filter(t => t !== steps[1]?.opp && t !== steps[0].opp))) ? 'ECL-LP' : 'OUT';
    }
    return { draw: d, steps, end };
  }
  // Monte Carlo: share of draws (after Q1 resolved) that give each club as Sirius's Q2 opponent.
  function odds(cfg, clubs, n, start) {
    const count = {}; let seeded = 0;
    for (let i = 0; i < n; i++) { const d = drawQ2(cfg, clubs, (start || 1) + i * 7919); count[d.opp.id] = (count[d.opp.id] || 0) + 1; if (d.siriusSeeded) seeded++; }
    return { count, n, seeded };
  }
  // Seeded draw in groups (sizes = seeded entries per group). Regroups if a group has no legal pairing.
  function groupDraw(entries, sizes, f, r) {
    const [se, un] = splitSeed(entries, entries.length / 2, r);
    for (let tries = 0; tries < 50; tries++) {
      const s = shuffle(se, r), u = shuffle(un, r); let at = 0, out = [];
      try { for (const n of sizes) { out = out.concat(pairUp(s.slice(at, at + n), u.slice(at, at + n), f, r)); at += n; } return out; } catch { /* regroup */ }
    }
    throw new Error('no legal draw');
  }
  // Entries whose identity is unknown on draw day: UEFA uses the higher coefficient of the tie for its winner, the lower for its loser.
  const winnerOf = t => ({ teams: t.slice(), coef: Math.max(...t.map(x => x.coef)), tie: t });
  const loserOf = t => ({ teams: t.slice(), coef: Math.min(...t.map(x => x.coef)), tie: t });
  // Opponents in Sirius's second and third tie, given the results so far. Every simulated summer is followed down all branches,
  // weighted by how likely Sirius is to get there. Returns shares per route: W, L (tie 2), WW, LL (tie 3), and for X
  // (one win, Europa League play-off) the chance that the club is in that round at all, since most of that field is not in our data.
  function later(cfg, clubs, n, start) {
    const f = cfg.forbidden, out = { W: {}, L: {}, WW: {}, LL: {}, X: {} }, tot = { W: 0, L: 0, WW: 0, LL: 0, X: 0 }, seeded = { W: 0, L: 0, WW: 0, LL: 0 };
    const add = (k, t, w) => { out[k][t.id] = (out[k][t.id] || 0) + w; };
    for (let i = 0; i < n; i++) {
      const d = drawQ2(cfg, clubs, (start || 1) + i * 7919), r = d.r, S = d.ch.sirius, isS = t => t.id === S.id;
      const pWin = o => { const a = strength(S, cfg) ** 0.8, b = strength(o, cfg) ** 0.8; return a / (a + b); };
      const res = new Map(), solve = t => { if (!res.has(t)) { const w = beats(t[0], t[1], cfg, r); res.set(t, [w, w === t[0] ? t[1] : t[0]]); } return res.get(t); };
      const q1L = [], firm = e => {
        if (e.teams.length < 2) return e.teams[0];
        const w = e === d.oppEntry ? d.opp : beats(e.teams[0], e.teams[1], cfg, r); q1L.push([e.teams.find(t => t !== w), e]); return w;
      };
      const q2 = d.pairs.map(([a, b]) => [firm(a), firm(b)]), mine = q2.find(t => t.some(isS)), p1 = pWin(d.opp);
      const q3 = groupDraw(q2.map(winnerOf), [6], f, r), el3 = groupDraw(q2.map(loserOf), [3, 3], f, r);
      const meet = (draw, pick) => { const pair = draw.find(p => p.some(e => e.tie === mine)), me = pair.find(e => e.tie === mine), o = pair.find(e => e !== me); return { opp: solve(o.tie)[pick], seeded: pair[0] === me }; };
      const w2 = meet(q3, 0), l2 = meet(el3, 1), p2w = pWin(w2.opp), p2l = pWin(l2.opp);
      add('W', w2.opp, p1); tot.W += p1; seeded.W += w2.seeded * p1;
      add('L', l2.opp, 1 - p1); tot.L += 1 - p1; seeded.L += l2.seeded * (1 - p1);
      // Real tie-2 fixtures in each branch (s = true if Sirius won tie 1).
      const fix = (draw, pick, s) => draw.map(p => p.map(e => e.tie === mine ? ((pick === 0) === s ? S : d.opp) : solve(e.tie)[pick]));
      const last = (entries, sizes, w, k, own, pickOf) => {
        const pair = groupDraw(entries, sizes, f, r).find(p => p.some(e => e.tie === own)), me = pair.find(e => e.tie === own), o = pair.find(e => e !== me);
        add(k, o.tie ? solve(o.tie)[pickOf(o)] : o.teams[0], w); tot[k] += w; seeded[k] += (pair[0] === me) * w;
      };
      const q3W = fix(q3, 0, true), own3 = q3W.find(t => t.some(isS));
      last([...q3W.map(winnerOf), ...d.ch.po.map(t => entry([t]))], [5], p1 * p2w, 'WW', own3, () => 0);
      const el3L = fix(el3, 1, false), ownL = el3L.find(t => t.some(isS));
      // Conference League champions path: the Q1 losers. Eight clubs are needed in its third round, so 15 losers give one bye and 14 give two.
      const q1 = shuffle(q1L, r), byes = q1.splice(0, 16 - q1.length).map(x => x[0]), c2 = groupDraw(q1.map(([t, e]) => ({ teams: [t], coef: Math.min(...e.teams.map(x => x.coef)) })), q1.length === 14 ? [4, 3] : [3, 3], f, r).map(([a, b]) => [a.teams[0], b.teams[0]]);
      const c3 = groupDraw([...c2.map(winnerOf), ...byes.map(t => entry([t]))], [2, 2], f, r).map(p => p.map(e => e.tie ? solve(e.tie)[0] : e.teams[0]));
      const lose = el3L.map(loserOf), win = c3.map(winnerOf);
      last([...lose, ...win], [2, 3], (1 - p1) * (1 - p2l), 'LL', ownL, o => lose.includes(o) ? 1 : 0);
      // Europa League play-off: losers of CL Q3 and winners of EL Q3 (champions path) in the two one-win branches.
      for (const [s, w, a, b] of [[true, p1 * (1 - p2w), q3W, fix(el3, 1, true)], [false, (1 - p1) * p2l, fix(q3, 0, false), el3L]]) {
        for (const t of a) if (!t.some(isS)) add('X', solve(t)[1], w);
        for (const t of b) if (!t.some(isS)) add('X', solve(t)[0], w);
        tot.X += w;
      }
    }
    for (const k in out) for (const id in out[k]) out[k][id] = 100 * out[k][id] / tot[k];
    for (const k in seeded) seeded[k] = 100 * seeded[k] / tot[k];
    return { ...out, seeded, reach: Object.fromEntries(Object.entries(tot).map(([k, v]) => [k, 100 * v / n])) };
  }
  globalThis.HundSim = { rng, drawQ2, road, odds, later, clash };
})();
