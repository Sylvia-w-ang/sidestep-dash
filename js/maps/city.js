// Rooftop city: a run across the skyline from laundry lines to the airship mast, sunset into neon night.
import { THREE, C, TAU, H, LANE, ring, dome, canopy, rnd, int, bag, lit, K, Y, O, V, R, rep, pickKinds, flat, hill, clouds, stars, laneMarks } from '../shapes.js';
import { SOLID } from '../props.js';

const paint = ['#ff4f6d', '#19c2b8', '#ffc94d', '#3d6bdc', '#ff9d8a', '#8d5bd0', '#ff8a3c', '#f6ecff', '#e858b0', '#2f8f6b'];
const GLOW = '#ffd27a', STEEL = '#7b7f9e', DARK = '#2a2547', BRICK = '#8d4a55', BRICK2 = '#7a3f4e';
// Side buildings rise out of the streets, with lit windows facing the runner.
const tower = (s, a, w = 4.4, d = 4.6) => {
  const wall = ['#5a4d7f', '#6b4a72', '#4a5488', '#74505f'][int(0, 3)];
  return [K(w, 15, d, wall, 0, -7.65, 0), K(w + 0.25, 0.35, d + 0.25, a, 0, -0.1, 0), ...rep(10, i => (Math.random() < 0.6 ? [K(0.65, 0.95, 0.06, lit(i % 3 ? GLOW : '#9fe8ff', 1.4), (i % 4 - 1.5) * w / 4.6, -1.3 - Math.floor(i / 4) * 1.7, d / 2 + 0.02)] : [])), ...rep(6, i => (Math.random() < 0.6 ? [K(0.06, 0.95, 0.65, lit(GLOW, 1.4), -s * (w / 2 + 0.02), -1.3 - Math.floor(i / 3) * 1.7, (i % 3 - 1) * d / 3.6)] : []))];
};

const side = {
  watertank: (s, a, b) => { const h = rnd(1.6, 2.8), r = rnd(1, 1.4); return [...tower(s, b), ...rep(4, i => [K(0.14, h, 0.14, DARK, (i % 2 - 0.5) * r * 1.3, h / 2, (i > 1 ? 0.5 : -0.5) * r * 1.3)]), Y(r, r, 1.7, a, 0, h + 0.85, 0, 14), ...[0.3, 1.4].map(y => Y(r + 0.04, r + 0.04, 0.12, b, 0, h + y, 0, 14)), V(r * 1.12, 0.9, DARK, 0, h + 2.1, 0, 14)]; },
  laundry: (s, a, b) => { const n = int(4, 7); return [...tower(s, a), ...[-1.8, 1.8].map(x => K(0.12, 2.5, 0.12, STEEL, x, 1.25, 0)), K(3.7, 0.04, 0.04, '#f6ecff', 0, 2.4, 0), ...rep(n, i => { const w = rnd(0.35, 0.55), h = rnd(0.6, 1.3); return [K(w, h, 0.05, [a, b, '#f6ecff', '#ffc94d'][i % 4], (i + 0.5) * 3.4 / n - 1.7, 2.38 - h / 2, 0, [rnd(-0.2, 0.2), 0, 0])]; })]; },
  garden: (s, a, b) => [...tower(s, b), ...rep(int(3, 5), i => { const x = (i % 3 - 1) * 1.35, z = i > 2 ? -1.2 : 0.7, k = rnd(0.5, 0.8); return [K(1.1, 0.55, 0.9, i % 2 ? a : b, x, 0.3, z), O(k, i % 2 ? '#3f9068' : '#58a85f', x, 0.7 + k * 0.7, z, [1, 1.2, 1]), ...rep(3, j => [O(0.12, i % 2 ? b : a, x + Math.cos(j * 2.1) * k * 0.8, 1 + k * 0.6 + j * 0.15, z + k * 0.75, [1, 1, 1], 6)])]; })],
  greenhouse: (s, a, b) => { const h = rnd(1.3, 2); return [...tower(s, a), K(3.2, h, 2.6, lit('#a8ecd0', 1.15), 0, h / 2, 0), Y(1.6, 1.6, 2.6, lit('#c4f7df', 1.15), 0, h, 0, 14, [H, 0, 0], [1, 1, rnd(0.5, 0.9)]), ...[-1, 0, 1].map(k => K(0.1, h, 2.7, b, k * 1.55, h / 2, 0)), K(3.3, 0.12, 2.7, b, 0, h, 0)]; },
  neon: (s, a, b) => { const h = rnd(3, 4.6), k = int(0, 3), ink = lit(a, 1.5), ink2 = lit(b, 1.5); return [...tower(s, a), ...[-1.1, 1.1].map(x => K(0.15, h, 0.15, STEEL, x, h / 2, -0.2)), K(3, 2.2, 0.2, DARK, 0, h, 0), ...[-1, 1].flatMap(d => [K(3.1, 0.12, 0.26, ink, 0, h + d * 1.1, 0.02), K(0.12, 2.2, 0.26, ink, d * 1.5, h, 0.02)]),
    ...[() => [[ring(0.6, 0.1), ink2, [0, h, 0.2]], O(0.25, ink, 0, h, 0.2)], () => [V(0.6, 1.1, ink2, 0, h - 0.15, 0.2, 3, [0, 0, 0], [1, 1, 0.2]), O(0.4, ink, 0, h + 0.5, 0.2, [1, 1, 0.3])], () => rep(5, i => [K(0.3, 0.4 + i * 0.28, 0.1, i % 2 ? ink : ink2, i * 0.48 - 0.96, h - 0.6 + i * 0.14, 0.2)]), () => rep(4, i => [K(2.2 - i * 0.4, 0.16, 0.1, i % 2 ? ink : ink2, 0, h + 0.6 - i * 0.4, 0.2)])][k]()]; },
  screen: (s, a, b) => { const h = rnd(2.4, 3.2); return [...tower(s, b), K(3.8, 2.5, 0.3, DARK, 0, h, 0), ...rep(12, i => [K(0.86, 0.68, 0.06, lit([a, b, '#ffc94d', '#f6ecff'][int(0, 3)], 1.25), (i % 4 - 1.5) * 0.9, h + (Math.floor(i / 4) - 1) * 0.74, 0.17)]), ...[-1.3, 1.3].map(x => K(0.2, h, 0.2, STEEL, x, h / 2, -0.25))]; },
  chimneys: (s, a, b) => [...tower(s, BRICK), ...rep(int(2, 4), i => { const h = rnd(1.8, 4), x = i * 1.15 - 1.5; return [K(0.85, h, 0.85, i % 2 ? BRICK : BRICK2, x, h / 2, 0), K(1, 0.2, 1, i % 2 ? a : b, x, h, 0), Y(0.2, 0.25, 0.55, '#d98a5a', x, h + 0.35, 0, 8), ...rep(3, j => [O(0.22 + j * 0.12, '#cfc4e6', x + j * 0.24, h + 0.9 + j * 0.55, 0, [1, 1, 1], 7)])]; })],
  skylight: (s, a, b) => { const n = int(2, 3), h = rnd(1, 1.8); return [...tower(s, a), ...rep(n, i => [[new THREE.ConeGeometry(0.95, h, 4), lit(GLOW, 1.25), [(i - (n - 1) / 2) * 1.45, h / 2 + 0.2, 0.4], [0, Math.PI / 4, 0]], K(1.45, 0.3, 1.45, b, (i - (n - 1) / 2) * 1.45, 0.1, 0.4)]), K(1.3, 2, 1.2, a, s * 0.8, 1, -1.4), K(0.6, 1.4, 0.06, DARK, s * 0.8, 0.7, -0.78)]; },
  mast: (s, a, b) => { const h = rnd(5, 8), n = 7; return [...tower(s, b, 3.6, 3.6), ...rep(3, k => [K(0.1, h, 0.1, k ? a : b, Math.cos(k * 2.09) * 0.4, h / 2, Math.sin(k * 2.09) * 0.4)]), ...rep(n, i => [K(0.95, 0.07, 0.07, i % 2 ? a : '#f6ecff', 0, (i + 0.5) * h / n, 0.1, [0, 0, i % 2 ? 0.7 : -0.7])]), O(0.22, lit('#ff4f6d', 1.8), 0, h + 0.2, 0), Y(0.6, 0.15, 0.35, '#f6ecff', -s * 0.6, h * 0.65, 0.3, 12, [H, 0, 0])]; },
  spire: (s, a, b) => { const n = int(3, 5); return [...tower(s, a), ...rep(n, i => { const w = 3.2 - i * 0.55; return [K(w, 1.35, w, i % 2 ? '#6b4a72' : '#5a4d7f', 0, 0.68 + i * 1.35, 0), K(w + 0.15, 0.14, w + 0.15, i % 2 ? a : b, 0, 1.33 + i * 1.35, 0), ...[-0.28, 0.28].map(k => K(0.32, 0.65, 0.05, lit(GLOW, 1.4), k * w, 0.68 + i * 1.35, w / 2 + 0.02))]; }), V(0.5, 1.9, b, 0, n * 1.35 + 0.95, 0, 6)]; },
  helipad: (s, a, b) => { const r = rnd(1.6, 2); return [...tower(s, a, 4.6, 4.8), Y(r, r + 0.15, 0.3, DARK, 0, 0.25, 0, 18), [ring(r * 0.82, 0.07), lit(b, 1.4), [0, 0.42, 0], [H, 0, 0]], ...[-0.45, 0.45].map(x => K(0.16, 0.05, 1.2, '#f6ecff', x, 0.43, 0)), K(0.8, 0.05, 0.16, '#f6ecff', 0, 0.43, 0), O(0.6, a, 0, 1.25, -0.2, [0.9, 0.8, 1.2]), K(0.16, 0.16, 1.7, b, 0, 1.35, -1.3), K(3.2, 0.05, 0.16, '#f6ecff', 0, 1.95, -0.2, [0, rnd(0, 3), 0]), K(0.1, 0.4, 0.1, DARK, 0, 1.8, -0.2)]; },
  loft: (s, a, b) => [...tower(s, b), K(2.6, 1.6, 1.8, a, 0, 1.5, 0), ...[-1.1, 1.1].map(x => K(0.14, 0.8, 0.14, DARK, x, 0.4, 0)), K(3, 0.15, 2.3, b, 0, 2.4, 0, [0.18, 0, 0]), ...rep(6, i => [K(0.5, 0.42, 0.05, DARK, (i % 3 - 1) * 0.75, 1.2 + Math.floor(i / 3) * 0.62, 0.92)]), ...rep(int(2, 5), i => [O(0.2, '#c9c3e6', i * 0.6 - 1.2, 2.72, 0.3, [0.8, 0.8, 1.3], 7), O(0.13, '#8d86b8', i * 0.6 - 1.2, 2.93, 0.52, [1, 1, 1], 6)])],
};
const stretch = (name, sky, sea, deck, rail, line, kinds) => ({ name, sky, sea, deck, rail, line, build: pickKinds(side, kinds) });
const stretches = [
  stretch('Laundry roofs', ['#5b55a8', '#e07f9a', '#ffc78a'], '#7a5a8c', ['#c99a94', '#bc8b88', '#d6aaa2'], '#ff8a3c', '#fff6e6', 'laundry watertank chimneys loft'),
  stretch('Garden terraces', ['#4b4a9c', '#c96f9e', '#ffaf85'], '#6c5088', ['#a59ab8', '#968ba9', '#b4aac6'], '#58a85f', '#ffc94d', 'garden greenhouse laundry skylight'),
  stretch('Brick stacks', ['#40408c', '#a9609e', '#ff9488'], '#5d467e', ['#a0626a', '#92565f', '#ae7077'], '#ffc94d', '#f6ecff', 'chimneys spire watertank garden'),
  stretch('Neon quarter', ['#2f2f74', '#7f4f9c', '#f0709c'], '#4c3b74', ['#6a5f96', '#5d5388', '#776ca4'], '#19c2b8', '#ff4f6d', 'neon screen skylight loft'),
  stretch('Tower tops', ['#222660', '#574a94', '#c763a4'], '#3e346a', ['#56608f', '#4a5482', '#636d9d'], '#ff4f6d', '#19c2b8', 'mast spire helipad greenhouse'),
  stretch('Airship dock', ['#171c4a', '#3c4088', '#9a5cb0'], '#332d60', ['#5b5080', '#4f4574', '#685d8e'], '#ffc94d', '#ffc94d', 'neon mast helipad screen'),
];

const solids = {
  ...pickKinds(SOLID, 'crates barrel sign cart cases drum'),
  aircon: (a, b) => [[K(1.8, 1.35, 1, a, 0, 0.8, 0), Y(0.52, 0.52, 0.06, DARK, -0.25, 0.85, 0.52, 16, [H, 0, 0]), ...rep(3, i => [K(0.95, 0.17, 0.05, '#f6ecff', -0.25, 0.85, 0.57, [0, 0, i * 1.05])]), ...rep(4, i => [K(0.42, 0.08, 0.05, DARK, 0.62, 0.45 + i * 0.25, 0.52)]), K(1.9, 0.12, 1.1, b, 0, 1.5, 0), ...[-0.7, 0.7].map(x => K(0.2, 0.15, 1, DARK, x, 0.07, 0))], 1.56],
  pigeon: (a, b) => [[O(0.75, '#8d86b8', 0, 0.95, 0, [0.95, 0.9, 1.15], 12), O(0.42, '#a9a2d2', 0, 1.75, 0.35, [1, 1, 1], 10), Y(0.4, 0.5, 0.3, a, 0, 1.4, 0.25, 12), V(0.1, 0.3, '#ff8a3c', 0, 1.7, 0.85, 6, [H, 0, 0]), ...[-1, 1].flatMap(k => [O(0.1, '#fff', k * 0.24, 1.86, 0.66, [1, 1, 1], 7), O(0.05, C.ink, k * 0.25, 1.87, 0.75, [1, 1, 1], 5), O(0.5, '#6f689c', k * 0.62, 1, -0.1, [0.35, 0.8, 1.25], 9), K(0.4, 0.1, 0.5, b, k * 0.62, 0.95, 0.15), Y(0.06, 0.06, 0.4, '#ff8a3c', k * 0.28, 0.2, 0.1, 5)])], 2.15],
  dish: (a, b) => [[K(1.2, 0.3, 1.2, DARK, 0, 0.15, 0), Y(0.12, 0.16, 1.1, b, 0, 0.8, 0), Y(0.95, 0.25, 0.45, a, 0, 1.5, 0.15, 16, [H * 0.75, 0, 0]), Y(0.8, 0.8, 0.05, '#f6ecff', 0, 1.6, 0.36, 16, [H * 0.75, 0, 0]), K(0.05, 0.05, 0.8, DARK, 0, 1.72, 0.7, [-0.4, 0, 0]), O(0.13, lit('#ff4f6d', 1.5), 0, 1.88, 1.05)], 0],
  cat: (a, b) => [[O(0.68, a, 0, 0.75, -0.1, [1, 1.1, 0.95], 12), O(0.48, a, 0, 1.65, 0.1, [1.12, 0.95, 0.95], 11), ...[-1, 1].flatMap(k => [V(0.19, 0.38, a, k * 0.32, 2.15, 0.1, 4), O(0.11, lit('#ffe27a', 1.2), k * 0.2, 1.72, 0.52, [1, 1, 0.6], 7), O(0.05, C.ink, k * 0.2, 1.72, 0.6, [0.6, 1.3, 1], 5), O(0.2, b, k * 0.3, 0.14, 0.5, [1, 0.7, 1.3], 7)]), Y(0.43, 0.47, 0.14, b, 0, 1.27, 0.05, 12), O(0.09, C.sun, 0, 1.18, 0.5, [1, 1, 1], 6), ...rep(5, i => [O(0.15, i % 2 ? b : a, 0.6 + Math.sin(i * 0.5) * 0.28, 0.25 + i * 0.27, -0.3, [1, 1, 1], 7)])], 2.05],
  speaker: (a, b) => [[...[-0.48, 0.48].flatMap(x => [K(0.88, 1.9, 0.85, a, x, 0.97, 0), ...[[0.6, 0.33], [1.42, 0.24]].flatMap(([y, r]) => [Y(r, r, 0.06, DARK, x, y, 0.43, 14, [H, 0, 0]), Y(r * 0.45, r * 0.45, 0.1, b, x, y, 0.45, 10, [H, 0, 0])])]), K(1.95, 0.1, 0.95, b, 0, 1.95, 0)], 2],
  tyre: (a, b) => [[[ring(0.68, 0.3), DARK, [0, 0, 0], [0, H, 0]], Y(0.42, 0.42, 0.3, a, 0, 0, 0, 14, [0, 0, H]), Y(0.15, 0.15, 0.4, b, 0, 0, 0, 8, [0, 0, H]), ...rep(6, i => [K(0.62, 0.12, 0.12, STEEL, 0, Math.cos(i * 1.047) * 0.94, Math.sin(i * 1.047) * 0.94), K(0.34, 0.7, 0.08, b, 0, 0, 0, [i * 1.047, 0, 0])])], 0, 0.98],
  vending: (a, b) => [[K(1.5, 2.2, 0.95, a, 0, 1.12, 0), K(0.95, 1.4, 0.06, lit('#d8f6ff', 1.2), -0.2, 1.35, 0.48), ...rep(9, i => [Y(0.1, 0.1, 0.27, [b, '#ffc94d', '#2f8f6b'][i % 3], (i % 3 - 1) * 0.28 - 0.2, 0.93 + Math.floor(i / 3) * 0.44, 0.54, 8)]), K(0.25, 0.5, 0.06, DARK, 0.52, 1.45, 0.49), K(1, 0.24, 0.06, DARK, -0.2, 0.36, 0.49), K(1.6, 0.18, 1.05, b, 0, 2.24, 0)], 2.33],
  bins: (a, b) => [[...[[-0.48, a, b, 0], [0.48, b, a, 0.35]].flatMap(([x, c, d, t]) => [Y(0.44, 0.36, 1.2, c, x, 0.62, 0, 12), ...[0.35, 0.8].map(y => Y(0.45, 0.45, 0.07, d, x, y, 0, 12)), Y(0.49, 0.49, 0.1, d, x + t * 0.2, 1.3 + t * 0.2, 0, 12, [0, 0, -t]), O(0.1, DARK, x + t * 0.25, 1.38 + t * 0.2, 0)]), K(0.5, 0.45, 0.5, '#c9a06a', 0, 0.22, 0.6, [0, 0.4, 0])], 0],
  planter: (a, b) => [[K(1.8, 0.65, 0.85, a, 0, 0.33, 0), K(1.9, 0.14, 0.95, b, 0, 0.66, 0), ...rep(5, i => [O(0.3, i % 2 ? '#3f9068' : '#58a85f', i * 0.38 - 0.76, 0.95, 0, [1, 1.2, 1]), Y(0.03, 0.03, 0.6, '#3f9068', i * 0.38 - 0.76, 1.35, 0.1, 5), O(0.16, i % 2 ? b : '#ffc94d', i * 0.38 - 0.76, 1.65 + (i % 2) * 0.15, 0.1, [1, 1, 0.6], 7)])], 0],
};

function deck(st, len) {
  const tone = bag([...st.deck, ...st.deck]), n = Math.round((len - 3) / 2.5), d = (len - 3) / n, end = len / 2 - 1.5;
  const wall = ['#5a4d7f', '#6b4a72', '#4a5488', '#74505f'][int(0, 3)];
  return [ // one rooftop, then a plank bridge to the next
    K(8.4, 14, len - 3, wall, 0, -7.32, -1.5), ...rep(n, i => [-1, 1].map(s => K(4.12, 0.3, d - 0.05, new THREE.Color(tone()).multiplyScalar(rnd(0.94, 1.05)), s * 2.08, -0.15, (i + 0.5) * d - len / 2))),
    ...rep(6, i => [K(8, 0.16, 0.44, i % 2 ? '#b98a6a' : '#a87a5c', rnd(-0.1, 0.1), -0.09, end + (i - 2.5) * 0.5)]), ...[-3.4, 0, 3.4].map(x => K(0.2, 0.2, 3.4, DARK, x, -0.28, end)), ...laneMarks(st.line, len, 0.14),
    ...[-1, 1].flatMap(s => [K(0.4, 0.75, len - 3, wall, s * 4.15, 0.22, -1.5), K(0.5, 0.12, len - 3, st.rail, s * 4.15, 0.62, -1.5), ...rep(3, i => [O(0.13, lit(GLOW, 1.6), s * 4.15, 0.8, i * 5 - len / 2 + 2.5, [1, 1, 1], 7)]), K(0.08, 0.08, 3, st.rail, s * 4.05, 0.7, end)])];
}
// Streets far below: blocks of lower roofs and strings of lights.
const marks = () => rep(24, i => { const x = (Math.random() < 0.5 ? -1 : 1) * (13 + Math.random() ** 1.4 * 55), z = rnd(-18, 18), h = rnd(2, 9), w = rnd(3, 7); return [K(w, h, w, ['#4a3f74', '#54457c', '#3f4a7c', '#5f4a74'][i % 4], x, h / 2 - 14, z), K(w * 1.04, 0.2, w * 1.04, paint[i % 10], x, h - 14, z), ...rep(3, j => [K(0.6, 0.8, 0.05, lit(GLOW, 1.4), x + (j - 1) * w * 0.28, h * 0.6 - 14, z + w / 2 + 0.03)])]; });
function land() {
  const out = [...stars(90, 10), flat(9, 28, '#4b4a9c', 300, 66, -343, [0, 0, 0])];
  for (const [k, c, z] of [[0, '#6a4f92', -300], [1, '#54407e', -296], [2, '#413469', -292]]) for (let i = 0; i < 34; i++) {
    const w = rnd(9, 19), h = rnd(34, 82) - k * 9, x = -210 + i * 23 + rnd(-5, 5);
    out.push(K(w, h, 0.1, c, x, h / 2 - 88, z));
    if (i % 3 === 0) out.push(K(w * 0.6, 9, 0.1, c, x, h - 84, z), K(0.8, 13, 0.1, c, x, h - 76, z), flat(0.9, 8, '#ff7d93', x, h - 69, z + 0.1));
    if (i % 4 === 1) out.push(hill(w * 0.5, 9, 14, c, x, h - 88, z));
    for (let j = 0; j < 7; j++) out.push(K(1.1, 1.8, 0.1, j % 3 ? '#ffd27a' : '#9fe8ff', x + (int(0, 3) - 1.5) * w * 0.22, h - 92 - j * 4.4, z + 0.2));
  }
  return out;
}
function finish() {
  const n = 12;
  return [Y(6.4, 6.4, 14, '#5a4d7f', 0, -7.3, -7, 16), Y(6.6, 6.6, 0.4, '#ffc94d', 0, -0.25, -7, 16), K(4, 0.15, 5, '#ff4f6d', 0, 0.12, 1.2), ...rep(12, i => [O(0.18, lit(GLOW, 1.7), Math.cos(i * TAU / 12) * 6.2, 0.2, -7 + Math.sin(i * TAU / 12) * 6.2, [1, 1, 1], 7)]),
    ...rep(n, i => [[new THREE.SphereGeometry(4.6, 3, 14, i * TAU / n, TAU / n), i % 2 ? '#ff4f6d' : '#f6ecff', [0, 9.4, -12], [H, 0, 0], [1, 2.3, 1]]]),
    ...rep(4, i => [K(0.35, 5, 4, '#19c2b8', Math.cos(i * H + 0.785) * 4, 9.4 + Math.sin(i * H + 0.785) * 4, -20, [0, 0, i * H + 0.785 - H])]),
    K(4.2, 2.6, 8, '#3d6bdc', 0, 2.2, -10), K(4.4, 0.35, 8.2, '#ffc94d', 0, 3.4, -10), K(4.4, 0.35, 8.2, '#ffc94d', 0, 1, -10), K(1.4, 2, 0.1, DARK, 0, 1.6, -5.96), ...[-1.4, 1.4].map(x => K(0.8, 0.9, 0.1, lit(GLOW, 1.5), x, 2.4, -5.96)), ...[-1.4, 1.4].flatMap(x => [-7.5, -12].map(z => K(0.12, 2.2, 0.12, DARK, x, 4.4, z))),
    ...[-5.2, 5.2].flatMap(x => [K(0.3, 8, 0.3, STEEL, x, 4, -8), O(0.35, lit('#ff4f6d', 1.8), x, 8.2, -8)])];
}

export default {
  id: 'city', name: 'Rooftop city', ride: 'airship', paint, stretches, solids, deck, marks, land, finish,
  groundY: -14, sideY: 0,
  disc: { colour: '#fff2d8', r: 15, from: [-52, 12], to: [-10, 48] },
  light: { sun: ['#ffc79a', '#a9b4ff'], power: [2.3, 1.7], glow: ['#ffe0ea', '#c3b8ff'], under: '#8a6bb8' },
  tune: { scale: [0, 3, 5, 7, 10], beat: 0.152, low: -5, voices: ['square', 'sawtooth', 'triangle'] },
  hat: '#19c2b8',
  look: {
    top: ['#ffc94d', '#ffc94d'], arms: '#ffc94d', legs: '#3b3670', shins: '#3b3670', shoes: '#f6ecff', cape: ['#ff4f6d', '#19c2b8'], capeWidth: 0.72,
    wear: [[new THREE.SphereGeometry(0.36, 14, 8, 0, TAU, 0, Math.PI * 0.5), '#19c2b8', [0, 2.36, 0]], K(0.42, 0.05, 0.32, '#19c2b8', 0, 2.38, 0.46, [0.2, 0, 0]), O(0.06, '#f6ecff', 0, 2.73, 0), [ring(0.4, 0.05, Math.PI), DARK, [0, 2.34, 0]], ...[-0.38, 0.38].map(x => Y(0.16, 0.16, 0.14, '#ff4f6d', x, 2.3, 0, 12, [0, 0, H])), K(0.6, 0.12, 0.5, '#ff4f6d', 0, 1.42, 0)],
  },
  icon: '<ellipse cx="24" cy="12" rx="21" ry="10" fill="#ff4f6d"/><ellipse cx="24" cy="12" rx="21" ry="4" fill="#fff6e6"/><path d="M2 3l9 6H3zM2 21l9-6H3z" fill="#19c2b8"/><path d="M15 23h18l-3 7H18z" fill="#3d6bdc"/><path d="M18 24h3v3h-3zM23 24h3v3h-3zM28 24h3v3h-3z" fill="#ffc94d"/>',
};
