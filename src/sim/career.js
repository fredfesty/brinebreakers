// A club's life between matches: squad, money, market, league table, promotion.
import { RIVALS, LEAGUES, NAMES, STATS, SKINS } from './teams.js';
import { makeRng, clamp, floor, max, min, round } from '../core/math.js';
export const CAPS = [5, 7, 9, 10];
export const DIFFS = ['Paddler', 'Swimmer', 'Diver'];
export const MULT = [1.15, 1.8, 2.5, 3.2];
export const WEEKS = 5;
const BIAS = [{ pace: -.6, muscle: 0, arm: .9, shell: .5 }, { pace: -.4, muscle: .8, arm: -.4, shell: .6 }, { pace: -.2, muscle: .6, arm: -.4, shell: .4 }, { pace: .5, muscle: 0, arm: .3, shell: -.2 }, { pace: .5, muscle: -.4, arm: .6, shell: -.6 }, { pace: .6, muscle: -.4, arm: .5, shell: -.6 }];
export function rivalStats(t, bump = 0) { return BIAS.map((b, r) => Object.fromEntries(STATS.map((s, i) => [s, clamp(t.st + bump + b[s] * 1.0 + (((r * 7 + i * 3 + t.name.length) % 5) - 2) * .18, 1, 11)]))); }
const person = (rng, role, avg, cap) => { const p = { name: rng.pick(NAMES), role, skin: rng.int(SKINS.length) }; for (const s of STATS) p[s] = clamp(round(avg + BIAS[role][s] + (rng() - .5) * 1.6), 1, cap); return p; };
export function newCareer({ name = 'The Hermits', col = 0, trim = 9, crest = 'crab', diff = 1, coop = false, seed = 1 } = {}) {
  const rng = makeRng(seed), c = { v: 1, name, col, trim, crest, diff, coop, league: 0, season: 1, week: 0, cash: 260, squad: [], tactic: 1, seed: rng.get(), titles: 0, played: 0, stage: 'league', log: [] }, used = new Set(); for (let r = 0; r < 6; r++) { let p; do p = person(rng, r, 3, 5); while (used.has(p.name)); used.add(p.name); c.squad.push(p); } c.seed = rng.get(); newSeason(c); return c;
}
const withRng = (c, f) => { const r = makeRng(1); r.set(c.seed || 1); const o = f(r); c.seed = r.get(); return o; };
export function newSeason(c) { c.week = 0; c.stage = 'league'; c.table = [0, 1, 2, 3, 4, 5].map(i => ({ i, p: 0, w: 0, d: 0, l: 0, f: 0, a: 0 })); market(c); }
export const clubs = c => [{ name: c.name, me: true }, ...RIVALS[c.league]];
export const standing = c => c.table.map(t => ({ ...t, club: clubs(c)[t.i], me: t.i === 0 })).sort((a, b) => b.p - a.p || (b.f - b.a) - (a.f - a.a) || b.f - a.f || a.i - b.i);
export const opponent = c => c.stage === 'final' ? c.finalist : c.week + 1; // index into clubs()
export const rival = c => RIVALS[c.league][opponent(c) - 1];
export function market(c) { withRng(c, rng => { const cap = CAPS[c.league], roles = [0, 1, 2, 3, 4, 5].sort(() => rng() - .5).slice(0, 3); c.market = roles.map(r => { const mine = c.squad[r], avg = STATS.reduce((a, s) => a + mine[s], 0) / 4, p = person(rng, r, min(cap - .3, avg + .7 + rng() * .8), cap); while (c.squad.some(q => q.name === p.name)) p.name = rng.pick(NAMES); p.price = max(60, round((worth(p) * 1.0 - worth(mine) * .72) / 10) * 10); return p; }); }); }
export const cost = l => 20 + 12 * l;
const worth = p => STATS.reduce((a, s) => { for (let l = 1; l < p[s]; l++) a += cost(l); return a; }, 0) * .9;
export function train(c, r, s) { const p = c.squad[r], k = cost(p[s]); if (p[s] >= CAPS[c.league] || c.cash < k) return false; c.cash -= k; p[s]++; return true; }
export function sign(c, i) { const p = c.market[i]; if (!p || p.sold || c.cash < p.price) return false; c.cash -= p.price; const q = Object.assign({}, p); delete q.price; c.squad[p.role] = q; c.market[i] = { ...p, sold: true }; return true; }
export const TACTICS = [['Hold', { press: .25, rough: .35, pass: .5 }], ['Balanced', { press: .55, rough: .5, pass: .55 }], ['Press', { press: .95, rough: .85, pass: .4 }]];
export const myTeam = c => ({ name: c.name, skill: [.45, .55, .65, .75][c.league], style: TACTICS[c.tactic][1], st: c.squad.map(p => ({ pace: p.pace, muscle: p.muscle, arm: p.arm, shell: p.shell })) });
export function foeTeam(t, diff = 1, final = false) { const d = diff - 1; return { name: t.name, skill: clamp(t.skill + (d < 0 ? -.12 : d * .14) + (final ? .03 : 0), 0, 1), style: t.style, st: rivalStats(t, d * .55 + (final ? .15 : 0)) }; }
// other matches of the week, decided by reputation and a bit of luck
function sim(c, a, b) { withRng(c, rng => { const T = clubs(c), ra = T[a].st, rb = T[b].st, base = 24 + c.league * 6, g = r => max(0, round(base + r * 7 + (rng() + rng() - 1) * 22)); let x = g(ra - rb), y = g(rb - ra); note(c, a, x, y); note(c, b, y, x); }); }
const note = (c, i, f, a) => { const t = c.table.find(t => t.i === i); t.f += f; t.a += a; if (f > a) { t.w++; t.p += 3; } else if (f === a) { t.d++; t.p++; } else t.l++; };
const REST = [[2, 3, 4, 5], [1, 4, 3, 5], [1, 5, 2, 4], [1, 2, 3, 5], [1, 3, 2, 4]]; // who else meets whom while you play club week+1
export function result(c, f, a, coins = 0) { // books a finished match; returns what happened
  const k = MULT[c.league], win = f > a, draw = f === a, L = [['Gate money', round((win ? 300 : draw ? 190 : 130) * k)], ['Points scored', round(min(f, 90) * 2.2 * k)]]; if (coins) L.push(['Sand dollars picked up', round(coins * 45 * k)]); if (c.stage === 'final' && win) L.push(['Title prize', round(700 * k)]); const pay = L.reduce((s, l) => s + l[1], 0); c.cash += pay; c.played++; const o = { win, draw, lines: L, pay, stage: c.stage };
  if (c.stage === 'final') { if (win) { c.titles++; if (c.league === 3) { o.champion = true; c.champion = true; } else { c.league++; o.promoted = true; } } c.season++; newSeason(c); o.next = win ? 'up' : 'again'; }
  else { const opp = c.week + 1; note(c, 0, f, a); note(c, opp, a, f); const R = REST[c.week]; sim(c, R[0], R[1]); sim(c, R[2], R[3]); c.week++; if (c.week >= WEEKS) { const S = standing(c), i = S.findIndex(t => t.me); o.place = i + 1; if (i < 2) { c.stage = 'final'; c.finalist = S[1 - i].i; o.next = 'final'; market(c); } else { c.season++; o.table = S; newSeason(c); o.next = 'again'; } } else { market(c); o.next = 'week'; } }
  return o;
}
export const leagueOf = c => LEAGUES[c.league]; void floor;
