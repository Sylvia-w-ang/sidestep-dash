// Snowy peaks: a packed-snow trail from a pine village up to the cable car, morning into northern lights.
import { THREE, C, TAU, H, LANE, ring, dome, canopy, rnd, int, bag, lit, K, Y, O, V, R, rep, pickKinds, flat, hill, clouds, stars, laneMarks } from '../shapes.js';
import { SOLID } from '../props.js';

const paint = [C.red, '#2a8fb8', C.sun, '#2f7d5b', '#f58f7c', '#6b4f9a', '#f08a3c', '#fdfaf3', '#1f3f6e', '#b5305c'];
const S = '#f7fbff', S2 = '#dfeaf6', ICE = '#a9def0', ICE2 = '#7cc4e2', WOOD = '#8a5636', PINE = '#2f7d5b', PINE2 = '#3f9068';
const mound = (r = 2.2) => [O(r, S, 0, -0.1, 0, [1, 0.16, 0.9], 10)];
const roof = (w, d, y, c) => [-1, 1].flatMap(k => [K(w * 0.66, 0.16, d, c, k * w * 0.27, y, 0, [0, 0, -k * 0.65]), K(w * 0.64, 0.16, d * 0.96, S, k * w * 0.27, y + 0.15, 0, [0, 0, -k * 0.65])]);

const side = {
  cabin: (s, a, b) => { const w = rnd(2.8, 3.6), h = rnd(1.7, 2.3); return [...mound(2.6), ...rep(5, i => [K(w, h / 5 - 0.03, 2.6, i % 2 ? WOOD : '#9c6643', 0, (i + 0.5) * h / 5, 0)]), ...roof(w, 3.1, h + 0.5, a), K(0.45, 1.3, 0.45, '#83959b', w * 0.25, h + 1.2, -0.5), K(0.08, 1.2, 0.75, b, -s * w / 2, 0.6, 0.5), K(0.08, 0.55, 0.55, lit('#ffd27a'), -s * w / 2, 1.1, -0.5), K(0.6, 0.6, 0.08, lit('#ffd27a'), 0, h * 0.55, 1.32)]; },
  pine: (s, a, b) => { const n = int(3, 5), r = rnd(1.2, 1.8); return [...mound(1.6), Y(0.2, 0.26, 1.1, WOOD, 0, 0.5, 0), ...rep(n, i => { const k = 1 - i / (n + 0.6); return [V(r * k + 0.15, 1.5, i % 2 ? PINE : PINE2, 0, 1.4 + i * 0.85, 0, 9), V(r * k * 0.72, 0.75, S, 0, 1.84 + i * 0.85, 0, 9)]; }), ...rep(7, i => [O(0.13, i % 2 ? a : b, Math.cos(i * 2.4) * r * (0.95 - i * 0.09), 1 + i * 0.42, Math.abs(Math.sin(i * 2.4)) * r * (0.95 - i * 0.09), [1, 1, 1], 6)])]; },
  lantern: (s, a, b) => { const h = rnd(3, 4.4); return [...mound(1), Y(0.09, 0.13, h, a, 0, h / 2, 0), K(1.2, 0.1, 0.1, a, -s * 0.5, h, 0), ...[0.1, 0.95].map(x => K(0.42, 0.55, 0.42, lit('#ffd27a'), -s * x, h - 0.5, 0)), ...[0.1, 0.95].map(x => V(0.38, 0.32, b, -s * x, h - 0.08, 0, 4)), ...rep(4, i => [Y(0.14, 0.14, 0.16, b, 0, 0.6 + i * 0.6, 0)])]; },
  sleigh: (s, a, b) => [...mound(2.4), K(2, 0.8, 1.3, a, 0, 0.85, 0), K(0.2, 1.2, 1.3, a, -0.95, 1.25, 0, [0, 0, 0.25]), K(2.1, 0.12, 1.4, b, 0, 1.25, 0), ...[-0.5, 0.5].flatMap(z => [K(2.8, 0.1, 0.12, C.sun, 0.1, 0.2, z), K(0.1, 0.5, 0.1, C.sun, 0.6, 0.4, z), K(0.1, 0.5, 0.1, C.sun, -0.6, 0.4, z)]), ...rep(int(2, 4), i => [O(rnd(0.32, 0.5), i % 2 ? b : '#c9a06a', i * 0.45 - 0.6, 1.6, 0)])],
  fishhut: (s, a, b) => { const h = rnd(1.8, 2.5); return [...mound(2), ...rep(6, i => [K(0.38, h, 2, i % 2 ? a : b, i * 0.38 - 0.95, h / 2, 0)]), ...roof(2.6, 2.4, h + 0.35, WOOD), Y(1, 1, 0.08, '#3c7fa6', -s * 1.9, 0.12, 1.2, 14), K(0.05, 1.6, 0.05, WOOD, -s * 1.5, 0.8, 1.2, [0, 0, s * 0.5])]; },
  spires: (s, a, b) => [...mound(2.3), ...rep(int(4, 7), i => { const h = rnd(1.4, 4.6); return [V(rnd(0.4, 0.8), h, i % 2 ? ICE : ICE2, (i % 3 - 1) * 1.05 + rnd(-0.2, 0.2), h / 2, Math.floor(i / 3) - 0.8, 5, [rnd(-0.12, 0.12), i, rnd(-0.15, 0.15)])]; }), K(0.06, 1.6, 0.06, WOOD, -s * 1.7, 0.8, 1), K(0.7, 0.4, 0.05, a, -s * 1.35, 1.4, 1), K(0.7, 0.12, 0.06, b, -s * 1.35, 1.4, 1)],
  colony: (s, a, b) => [...mound(2.5), ...rep(int(3, 6), i => { const x = (i % 3 - 1) * 1.1, z = Math.floor(i / 3) * 1.1 - 0.5, k = rnd(0.7, 1.2); return [O(0.42 * k, '#2b3a4f', x, 0.75 * k, z, [1, 1.45, 0.9]), O(0.33 * k, '#fff', x, 0.7 * k, z + 0.14 * k, [0.95, 1.35, 0.9]), O(0.27 * k, '#2b3a4f', x, 1.5 * k, z), V(0.08, 0.26, '#f08a3c', x, 1.48 * k, z + 0.33 * k, 5, [H, 0, 0]), Y(0.3 * k, 0.3 * k, 0.13, i % 2 ? a : b, x, 1.25 * k, z)]; })],
  liftpole: (s, a, b) => { const h = rnd(5, 6.6); return [...mound(1.4), Y(0.18, 0.32, h, '#83959b', 0, h / 2, 0), K(3.4, 0.24, 0.3, a, 0, h, 0), ...[-1.5, 1.5].flatMap(x => [Y(0.26, 0.26, 0.14, C.ink, x, h + 0.2, 0, 10, [0, 0, H]), K(0.05, 0.05, 9, C.ink, x, h + 0.42, 0)]), K(0.07, 1.4, 0.07, C.ink, 1.5, h - 0.4, 1), K(1.3, 0.12, 0.6, b, 1.5, h - 1.2, 1), K(1.3, 0.7, 0.1, b, 1.5, h - 0.85, 0.7)]; },
  skirack: (s, a, b) => [...mound(2.3), K(3.4, 0.14, 0.14, WOOD, 0, 1.3, 0), ...[-1.6, 1.6].map(x => K(0.16, 1.5, 0.16, WOOD, x, 0.7, 0)), ...rep(int(4, 7), i => { const h = rnd(1.9, 2.8), c = i % 2 ? a : b; return [K(0.16, h, 0.06, c, i * 0.5 - 1.4, h / 2, 0.16, [-0.12, 0, 0]), K(0.16, 0.3, 0.06, c, i * 0.5 - 1.4, h + 0.05, -0.08, [-0.7, 0, 0])]; })],
  cairn: (s, a, b) => { const n = int(4, 6); return [...mound(1.8), ...rep(n, i => [R(1 - i * 0.14, ['#8b9aa6', '#74838f', '#a3b0ba'][i % 3], rnd(-0.12, 0.12), 0.4 + i * 0.72, 0, [1.2, 0.62, 1])]), O(0.4, S, 0, 0.55 + n * 0.68, 0, [1.3, 0.5, 1]), ...rep(7, i => [V(0.22, 0.42, i % 2 ? a : b, -s * (0.5 + i * 0.26), 0.75 + n * 0.62 - i * 0.42, 0.7, 3, [Math.PI, 0, 0])])]; },
  station: (s, a, b) => { const h = rnd(3.4, 5); return [...mound(2), ...[[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].map(([x, z]) => K(0.1, h, 0.1, '#fdfaf3', x, h / 2, z)), K(1.7, 1, 1.7, a, 0, h * 0.55, 0), K(1.9, 0.14, 1.9, S, 0, h * 0.55 + 0.56, 0), Y(0.05, 0.05, 1.4, C.ink, 0, h + 0.5, 0), ...rep(3, i => [O(0.18, b, Math.cos(i * 2.1) * 0.55, h + 1.1, Math.sin(i * 2.1) * 0.55, [1, 1, 1], 6), K(1.1, 0.05, 0.05, C.ink, 0, h + 1.1, 0, [0, i * 1.05, 0])]), K(0.8, 0.5, 0.06, lit('#ffd27a'), 0, h * 0.55, 0.87)]; },
  icearch: (s, a, b) => { const r = rnd(1.4, 1.9); return [...mound(2.5), ...rep(9, i => { const t = i / 8 * Math.PI; return [R(rnd(0.45, 0.65), i % 2 ? ICE : ICE2, Math.cos(t) * r, Math.sin(t) * r * 1.5 + 0.2, 0)]; }), ...rep(5, i => [V(0.12, rnd(0.4, 0.9), '#e3f6fd', (i - 2) * 0.42, r * 1.25 - Math.abs(i - 2) * 0.22, 0.1, 5, [Math.PI, 0, 0])]), O(0.35, lit(a, 1.3), 0, 0.5, 0), O(0.22, lit(b, 1.3), 0.5, 0.35, 0.3)]; },
};
const stretch = (name, sky, sea, deck, rail, line, kinds) => ({ name, sky, sea, deck, rail, line, build: pickKinds(side, kinds) });
const stretches = [
  stretch('Pine village', ['#5bb0dc', '#b9e1ee', '#fff1dc'], '#f1f7fd', ['#dbe8f3', '#cfdfee', '#e6eff7'], C.red, C.red, 'cabin pine lantern sleigh'),
  stretch('Frozen lake', ['#6cb9e0', '#c9eaf0', '#f3f5e6'], '#b6e2ef', ['#c3e3ef', '#b3d8e9', '#d3ecf4'], '#2a8fb8', '#1f3f6e', 'fishhut spires colony pine'),
  stretch('Ski slopes', ['#5c9bdc', '#bcd6f0', '#ffe9dc'], '#eaf2fb', ['#e3ecf7', '#d6e2f1', '#eef4fb'], C.sun, '#2a8fb8', 'liftpole skirack cabin lantern'),
  stretch('Ice caves', ['#5a77c4', '#a9b9e6', '#f2cfe0'], '#9fcfe8', ['#a5cde4', '#94bfdb', '#b8d9ec'], '#fdfaf3', '#6b4f9a', 'icearch spires cairn colony'),
  stretch('High pass', ['#4a5aa8', '#b38fc4', '#ffb59c'], '#d3d7ee', ['#cfd4ea', '#bfc6e0', '#dde0f0'], '#f08a3c', C.red, 'cairn station skirack sleigh'),
  stretch('Cable car station', ['#1f2f68', '#3f6f9a', '#7fd8b8'], '#a9c0e0', ['#aebfdd', '#9db0d2', '#c0cee6'], C.sun, C.sun, 'station liftpole icearch fishhut'),
];

const solids = {
  ...pickKinds(SOLID, 'crates barrel sign cases'),
  snowman: (a, b) => [[O(0.75, S, 0, 0.62, 0, [1.1, 0.9, 1], 12), O(0.52, S, 0, 1.5, 0, [1, 1, 1], 11), O(0.38, S, 0, 2.2, 0, [1, 1, 1], 10), Y(0.45, 0.45, 0.17, a, 0, 1.88, 0), K(0.2, 0.7, 0.1, a, 0.25, 1.6, 0.48), V(0.08, 0.45, '#f08a3c', 0, 2.2, 0.5, 6, [H, 0, 0]), ...[-0.13, 0.13].map(x => O(0.05, C.ink, x, 2.32, 0.34, [1, 1, 1], 5)), ...[1.35, 1.6].map(y => O(0.07, b, 0, y, 0.5, [1, 1, 1], 5)), ...[-1, 1].map(k => K(0.8, 0.07, 0.07, WOOD, k * 0.78, 1.75, 0, [0, 0, k * 0.5]))], 2.55],
  penguin: (a, b) => [[O(0.72, '#2b3a4f', 0, 1, 0, [1, 1.35, 0.85], 12), O(0.58, '#fff', 0, 0.92, 0.2, [0.95, 1.3, 0.8], 11), O(0.44, '#2b3a4f', 0, 2.05, 0, [1, 1, 1], 10), ...[-0.16, 0.16].flatMap(x => [O(0.12, '#fff', x, 2.12, 0.36, [1, 1, 1], 7), O(0.06, C.ink, x, 2.12, 0.46, [1, 1, 1], 5)]), V(0.12, 0.35, '#f08a3c', 0, 1.97, 0.55, 6, [H, 0, 0]), Y(0.48, 0.5, 0.2, a, 0, 1.7, 0), K(0.22, 0.7, 0.1, b, 0.28, 1.4, 0.58), ...[-1, 1].flatMap(k => [K(0.16, 0.95, 0.4, '#2b3a4f', k * 0.75, 1.15, 0, [0, 0, k * 0.4]), O(0.22, '#f08a3c', k * 0.3, 0.1, 0.3, [1, 0.45, 1.5], 7)])], 2.46],
  sled: (a, b) => [[...rep(5, i => [K(0.3, 0.12, 1.3, i % 2 ? a : b, i * 0.36 - 0.72, 0.75, 0, [0.25, 0, 0])]), ...[-0.75, 0.75].flatMap(x => [K(0.12, 0.12, 1.6, C.ink, x, 0.18, 0), K(0.1, 0.6, 0.1, C.ink, x, 0.45, 0.4), K(0.1, 0.6, 0.1, C.ink, x, 0.45, -0.4)]), K(1.7, 0.5, 0.8, '#c9a06a', 0, 1.1, -0.1), K(0.12, 0.54, 0.84, b, 0, 1.1, -0.1)], 1.36],
  logs: () => 0,
  snowball: (a, b) => [[O(0.95, S, 0, 0, 0, [1, 1, 1], 12), ...rep(9, i => [O(0.22, i % 3 ? S2 : (i % 2 ? a : b), Math.sin(i * 2.4) * 0.8, Math.cos(i * 1.7) * 0.8, Math.sin(i * 1.7) * Math.cos(i * 2.4) * 0.8, [1, 1, 1], 6)])], 0, 0.95],
  ice: (a, b) => [[K(1.3, 1.3, 1, ICE, -0.2, 0.65, 0, [0, 0.1, 0]), K(0.85, 0.85, 0.9, ICE2, 0.6, 0.42, 0.2, [0, -0.2, 0]), K(0.8, 0.7, 0.8, '#d8f2fb', -0.1, 1.6, 0, [0, 0.4, 0]), O(0.3, a, -0.25, 0.65, 0.4, [1.5, 0.7, 0.6], 7), V(0.2, 0.3, b, 0.2, 0.65, 0.44, 4, [0, 0, H])], 1.95],
  cocoa: (a, b) => [[Y(0.7, 0.6, 1.3, a, 0, 0.7, 0, 14), Y(0.72, 0.72, 0.2, b, 0, 1.05, 0, 14), Y(0.62, 0.62, 0.06, '#6b3f2a', 0, 1.37, 0, 14), [ring(0.35, 0.11), a, [0.82, 0.75, 0]], ...rep(4, i => [K(0.28, 0.2, 0.28, '#fff', Math.cos(i * 1.7) * 0.3, 1.46, Math.sin(i * 1.7) * 0.3, [0, i, 0.2])])], 1.55],
  skis: (a, b) => [[...[-1, 1].flatMap(k => [K(0.24, 2.4, 0.08, a, k * 0.35, 1.15, 0, [0, 0, k * 0.42]), K(0.24, 0.35, 0.08, b, k * -0.17, 2.28, 0.1, [0.6, 0, k * 0.42]), K(0.06, 1.9, 0.06, C.ink, k * 0.6, 0.9, 0.15, [0, 0, -k * 0.25])]), O(0.85, S, 0, 0.12, 0, [1.1, 0.4, 0.8], 10)], 2.1],
  gifts: (a, b) => [[...[[-0.45, 0.5, 1, a, b], [0.5, 0.38, 0.76, b, a], [-0.1, 1.33, 0.66, C.sun, C.red]].flatMap(([x, y, w, c, d]) => [K(w, w, w, c, x, y, 0), K(w * 0.18, w * 1.03, w * 1.03, d, x, y, 0), K(w * 1.03, w * 0.18, w * 1.03, d, x, y, 0)]), ...[-1, 1].map(k => [ring(0.14, 0.05), C.red, [-0.1 + k * 0.15, 1.78, 0]])], 1.9],
};
solids.logs = (a, b) => [[...[[-0.5, 0.36], [0.5, 0.36], [0, 1.02]].flatMap(([x, y], i) => [Y(0.4, 0.4, 1.3, WOOD, x, y, 0, 10, [H, 0, 0]), Y(0.33, 0.33, 1.34, '#e2b98a', x, y, 0, 10, [H, 0, 0]), Y(0.42, 0.42, 0.16, i % 2 ? a : b, x, y, 0.3, 10, [H, 0, 0])]), O(0.5, S, 0, 1.42, 0, [1, 0.3, 1.2], 8)], 1.56];

function deck(st, len) {
  const tone = bag([...st.deck, ...st.deck]), n = Math.round(len / 2);
  return [...rep(n, i => [K(8.3 + rnd(-0.2, 0.2), 0.3, len / n, new THREE.Color(tone()).multiplyScalar(rnd(0.97, 1.03)), 0, -0.15, (i + 0.5) * len / n - len / 2)]), ...laneMarks(st.line, len, 0.14),
    ...[-1, 1].flatMap(s => [...rep(Math.floor(len / 2.2), i => [O(rnd(0.5, 0.85), i % 3 ? S : S2, s * rnd(4.15, 4.5), 0.05, i * 2.2 - len / 2 + 1, [1, 0.75, 1.5], 7)]), ...rep(Math.floor(len / 6), i => [K(0.13, 1.7, 0.13, st.rail, s * 4.2, 0.9, i * 6 - len / 2 + 3), K(0.16, 0.25, 0.16, '#fdfaf3', s * 4.2, 1.45, i * 6 - len / 2 + 3)])])];
}
const marks = () => rep(26, i => [O(rnd(1, 4), i % 3 ? S : S2, (Math.random() < 0.5 ? -1 : 1) * (11 + Math.random() ** 1.5 * 50), -0.35, rnd(-18, 18), [1.3, rnd(0.12, 0.3), 1], 8)]);
function land() {
  const out = [...clouds(11, '#ffffff'), ...stars(50, 45)];
  // Layered mountains with snow caps, tallest where the trail ends.
  for (let i = 0; i < 17; i++) {
    const x = -170 + i * 44 + rnd(-12, 12), h = rnd(55, 95) + i * 1.4, w = h * rnd(0.55, 0.8), z = -299 + (i % 3) * 2;
    const peak = (k, c, dz) => [new THREE.BufferGeometry().setFromPoints([[-w * k, h * (1 - k)], [w * k, h * (1 - k)], [0, h]].map(([a, b]) => new THREE.Vector3(a, b, 0))), c, [x, -58, z + dz]];
    const tri = ([g, ...r]) => { g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); return [g, ...r]; };
    out.push(tri(peak(1, ['#7f9cc4', '#93aed2', '#6d8bb8'][i % 3], 0)), tri(peak(0.36, '#f7fbff', 0.3)));
  }
  // Ribbons of northern light wait at the far end.
  for (let i = 0; i < 26; i++) out.push([new THREE.PlaneGeometry(5, rnd(18, 34)), ['#8ff0c4', '#6fd8d0', '#b7f5a8'][i % 3], [300 + i * 5.2, 58 + Math.sin(i * 0.5) * 9, -330], [0, 0, 0.12]]);
  return out;
}
function finish() {
  return [K(12, 0.4, 12, '#9c6643', 0, -0.1, -5), K(4, 0.15, 5, C.sun, 0, 0.12, 1.2),
    ...[-5, 5].map(x => K(0.7, 9, 0.7, '#74838f', x, 4.5, -9)), K(12, 0.6, 1.4, C.red, 0, 9, -9), ...roof(12.5, 6, 10.4, '#1f3f6e'),
    ...[-0.5, 0.5].map(x => K(0.1, 0.1, 70, C.ink, x, 8.4, -30, [-0.05, 0, 0])), K(0.3, 2.4, 0.3, C.ink, 0, 7.3, -7),
    K(5.4, 3.6, 4, C.red, 0, 2.6, -7), K(5.6, 0.5, 4.2, '#fdfaf3', 0, 1.3, -7), K(5.7, 0.4, 4.3, '#fdfaf3', 0, 4.5, -7), K(1.6, 2.6, 0.1, C.ink, 0, 2, -4.95), ...[-1.8, 1.8].map(x => K(1.4, 1.4, 0.1, lit('#ffd27a'), x, 3, -4.95)),
    ...[-4, 4].flatMap(x => [O(1.3, S, x, 0, -1, [1.2, 0.5, 1]), V(1, 2.6, PINE, x * 1.25, 1.6, -2, 9), V(0.7, 1.2, S, x * 1.25, 2.5, -2, 9)])];
}

export default {
  id: 'snow', name: 'Snowy peaks', ride: 'cable car', paint, stretches, solids, deck, marks, land, finish,
  groundY: -0.35, sideY: -0.25,
  disc: { colour: '#fff7df', r: 13, from: [-48, 26], to: [-30, -50] },
  light: { sun: ['#fff0d2', '#ffc0b0'], power: [1.9, 1.2], glow: ['#eaf5ff', '#b8c8ff'], under: '#a9c4e6' },
  tune: { scale: [0, 2, 3, 7, 9], beat: 0.172, low: 2, voices: ['sine', 'triangle', 'sine'] },
  hat: '#2f7d5b',
  look: {
    top: [C.red, '#fdfaf3'], arms: C.red, legs: '#1f3f6e', shins: '#1f3f6e', shoes: C.sun, cape: ['#2f7d5b', '#fdfaf3'], capeWidth: 0.42,
    wear: [[new THREE.SphereGeometry(0.37, 14, 8, 0, TAU, 0, Math.PI * 0.55), '#2f7d5b', [0, 2.34, 0]], Y(0.385, 0.385, 0.15, '#fdfaf3', 0, 2.32, 0, 14), O(0.15, '#fdfaf3', 0, 2.78, 0), Y(0.27, 0.3, 0.17, '#2f7d5b', 0, 2.0, 0), ...[-0.37, 0.37].map(x => O(0.13, C.sun, x, 2.24, 0, [0.6, 1, 1], 7))],
  },
  icon: '<path d="M2 6 46 2v2L2 8z" fill="#12343b"/><path d="M22 4h4v8h-4z" fill="#12343b"/><rect x="9" y="11" width="30" height="19" rx="4" fill="#e8412f"/><path d="M13 15h9v7h-9zM26 15h9v7h-9z" fill="#ffc94d"/><path d="M9 25h30v2H9z" fill="#fff6e6"/>',
};
