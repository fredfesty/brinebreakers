// The shape of the court and what everything on it is worth.
import { cos, sin } from '../core/math.js';
export const COURT = { HX: 37, HY: 20, R: 8, MX: 27, MR: 3, MOUTH: .66, WHIRL: 6 };
export const WORTH = [3, 5, 8, 12];
export const ARCH_PTS = 1;
export const SHATTER_PTS = 2;
export const ARCHES = [[-12.5, 12.5, .45], [12.5, 12.5, -.45], [-12.5, -12.5, -.45], [12.5, -12.5, .45]].map(([x, y, a], i) => ({ i, x, y, a, nx: cos(a), ny: sin(a), w: 2.5 }));
