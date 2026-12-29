// Turns a player's state into a posed body: fourteen rigid pieces, all motion computed, nothing keyframed.
import { trs, mulT, sin, cos, abs, min, max, sat, lerp, smooth, PI, TAU } from '../core/math.js';
const D = PI / 180, id = (x, y, z, p = 0, r = 0, w = 0) => trs(x, y, z, w, p, r);
// pose fields: lean, roll, lift (z), sq (squash), yaw; arms: [pitch, spread, elbow] left/right; legs: [pitch, knee] left/right; head: pitch
const POSE = () => ({ lean: 0, roll: 0, lift: 0, yaw: 0, twist: 0, al: [0, .18, .3], ar: [0, .18, .3], ll: [0, 0], lr: [0, 0], head: 0, tumble: 0 });
export function pose(p, a, dt, own, ball) { // a: animation memory for this player
  const P = POSE(), sp = Math.hypot(p.vx, p.vy), t = a.t = (a.t || 0) + dt, run = sat(sp / 9); a.ph = (a.ph || 0) + sp * dt * .92; const s = sin(a.ph), c = cos(a.ph), A = run * .95;
  P.lean = .10 + run * .24; P.lift = abs(c) * run * .13; P.ll = [-s * A - .12 * run, max(0, -c) * 1.35 * run + .12]; P.lr = [s * A - .12 * run, max(0, c) * 1.35 * run + .12]; P.al = [s * A * .95, .20, .55 + run * .75]; P.ar = [-s * A * .95, .20, .55 + run * .75]; P.twist = s * run * .16; P.head = -P.lean * .8; const idle = 1 - run; P.lean += sin(t * 2.3 + p.id) * .02 * idle; P.lift += (sin(t * 2.3 + p.id) * .5 - .5) * .035 * idle; P.ll[1] += .22 * idle; P.lr[1] += .22 * idle; P.ll[0] -= .22 * idle; P.lr[0] -= .10 * idle;
  if (own) { P.al = [-1.15 + sin(a.ph) * .08, .05, .55]; if (p.aim > 0) { const k = p.aim; P.al = [lerp(-1.2, -2.9, sat(k * 3)), .25, .6]; P.ar = [-1.1, .3, .3]; P.twist = -.45 * sat(k * 3); P.lean -= .15 * k; } }
  else if (p.state === 'run' && ball && !ball.owner && Math.hypot(ball.x - p.x, ball.y - p.y) < 4.5) { P.al = [-1.5, .30, .35]; P.ar = [-1.5, .30, .35]; }
  if (p.state === 'throw') { const k = 1 - p.T / .26; P.al = [lerp(-2.7, -.5, smooth(0, .6, k)), .1, .15]; P.twist = lerp(-.5, .5, smooth(0, .6, k)); P.lean += .22 * sin(k * PI); }
  if (p.state === 'tackle') { const k = sat(1 - p.T / .32); P.lean = lerp(.4, 1.25, smooth(0, .5, k)); P.lift = .25 + sin(k * PI) * .45 - .5 * k; P.al = [-2.2, .35, .15]; P.ar = [-2.2, .35, .15]; P.ll = [.5, .25]; P.lr = [.2, .5]; P.head = -.8; }
  if (p.state === 'slide') { const k = sat(1 - p.T / .30); P.lean = lerp(1.35, .3, smooth(.35, 1, k)); P.lift = lerp(-.75, -.2, smooth(.4, 1, k)); P.al = [-1.9, .5, .3]; P.ar = [-1.9, .5, .3]; P.ll = [lerp(.3, -.9, k), .9]; P.lr = [.2, 1.1]; P.head = -.7; }
  if (p.state === 'down') { a.dn = (a.dn || 0) + dt; const k = a.dn, up = smooth(.42, .05, p.T), fly = sat(k / .34); P.lean = lerp(-.2 - 1.25 * smooth(0, .7, fly), .25, up); P.lift = sin(min(1, fly) * PI) * .75 * (1 - up) + lerp(0, -.98, smooth(.4, 1, fly)) * (1 - up) - .35 * sin(up * PI); P.roll = sin(k * 9 + p.id) * .35 * (1 - fly); P.al = [-.4 + sin(k * 22) * .5 * (1 - fly), 1.15 * (1 - up) + .2, .4]; P.ar = [-.3 - sin(k * 20) * .5 * (1 - fly), 1.25 * (1 - up) + .2, .5]; P.ll = [-.7 * (1 - up) - .3, .7]; P.lr = [-.35, .45 + up]; P.head = .1; } else a.dn = 0;
  if (p.state === 'cheer') { const h = abs(sin(t * 6.5 + p.id * 1.1)); P.lift = h * .7; P.lean = -.08; P.al = [-2.75 + sin(t * 13 + p.id) * .25, .35, .25]; P.ar = [-2.75 - sin(t * 13 + p.id) * .25, .35, .25]; P.ll = [-.35 * h, .7 * h]; P.lr = [.15 * h, .5 * h]; P.head = -.2; }
  if (p.state === 'mope') { P.lean = .42; P.head = .5; P.al = [.1, .05, .1]; P.ar = [.05, .05, .1]; } return P;
}
const HIP = 1.30;
// k: { col, trim, skin, crest, warden, hp 0..1, lamp, flash, hero, mv, s }
export function drawFigure(R, x, y, z, h, P, k) {
  const s = k.s || 1, mv = k.mv || [0, 0, 0], q = { vx: mv[0], vy: mv[1], vz: mv[2], hero: k.hero ? 1 : 0, flash: k.flash || 0, seed: .3, fade: k.fade, glow: k.glow ?? 1 }, club = { ...q, tint: k.col, tint2: k.trim }, limb = { ...q, tint: k.col, tint2: k.skin }, skin = { ...q, tint2: k.skin };
  const root = trs(x, y, z + (HIP + P.lift) * s, h + P.yaw, 0, 0, s), hips = mulT(root, id(0, 0, 0, P.lean * .55, P.roll, -P.twist * .5)), torso = mulT(root, id(sin(P.lean) * .05, 0, .10, P.lean, P.roll, P.twist)); R.mesh('pl_hips', hips, club); R.mesh('pl_torso', torso, { ...club, tint2: k.trim }); const hp = k.hp ?? 1; if (hp > .33) R.mesh('pl_back', torso, club);
  const nk = mulT(torso, id(.02, 0, 1.02, P.head)); R.mesh('pl_face', nk, skin); R.mesh(k.warden ? 'pl_h_warden' : 'pl_h_' + k.crest, nk, { ...club, tint: k.crest === 'angler' && !k.warden ? k.col : k.col });
  for (const e of [1, -1]) { const a = e > 0 ? P.al : P.ar, sh = mulT(torso, id(0, e * .64, .80, a[0], e * a[1])); if (hp > .66 || (hp > .33 && e > 0)) R.mesh('pl_pad', mulT(torso, trs(0, e * .56, .88, e > 0 ? 0 : PI, 0, 0)), club); R.mesh('pl_uarm', sh, limb); R.mesh('pl_farm', mulT(sh, id(0, 0, -.50, -a[2])), limb); const l = e > 0 ? P.ll : P.lr, th = mulT(hips, id(0, e * .21, -.06, l[0] - P.lean * .55)); R.mesh('pl_thigh', th, club); R.mesh('pl_shin', mulT(th, id(0, 0, -.55, l[1])), club); }
  return torso;
}
void D; void TAU; void cos;
