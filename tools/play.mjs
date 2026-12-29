// Lets bots play matches and reports what happens. node tools/play.mjs [n] [skillA] [skillB] [statA] [statB]
import { Match, DT } from '../src/sim/match.js';
const [n = 40, a = .5, b = .5, sa = 4, sb = 4] = process.argv.slice(2).map(Number);
const mk = (sk, v) => ({ name: 'T', skill: sk, st: Array.from({ length: 6 }, () => ({ pace: v, muscle: v, arm: v, shell: v })) });
const R = { w: [0, 0, 0], s: [0, 0], ev: {}, goals: [0, 0, 0, 0], poss: [0, 0] }; const t0 = Date.now();
for (let i = 0; i < n; i++) { const m = new Match({ teams: [mk(a, sa), mk(b, sb)], seed: i + 1 }); let k = 0; while (!m.over && k++ < 60 * 600) { m.step(); for (const e of m.ev) { R.ev[e.e] = (R.ev[e.e] || 0) + 1; if (e.e === 'goal') R.goals[e.surge]++; } m.ev.length = 0; if (m.P.some(p => !isFinite(p.x + p.y)) || !isFinite(m.ball.x)) throw new Error('NaN'); } if (!m.over) throw new Error('never ends'); const [x, y] = m.score; R.w[x > y ? 0 : x < y ? 2 : 1]++; R.s[0] += x; R.s[1] += y; for (const s of [0, 1]) R.poss[s] += m.teams[s].stat.poss; }
console.log('wins', R.w, 'avg score', R.s.map(v => (v / n).toFixed(1)).join(' - '), 'goals/match by surge', R.goals.map(v => (v / n).toFixed(1)).join(' '), 'poss', R.poss.map(v => (v / n).toFixed(0)).join('/')); console.log(Object.entries(R.ev).map(([k, v]) => k + ' ' + (v / n).toFixed(1)).join(', '), ((Date.now() - t0) / n).toFixed(0) + ' ms/match');
