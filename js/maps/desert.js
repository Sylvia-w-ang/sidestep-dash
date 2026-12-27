// Desert canyon: sandstone paving from a market town to a balloon field, bright noon into a red sunset.
import { THREE, C, TAU, H, LANE, ring, dome, canopy, rnd, int, bag, lit, K, Y, O, V, R, rep, pickKinds, flat, hill, clouds, stars, laneMarks } from '../shapes.js';
import { SOLID } from '../props.js';

const paint = [C.red, C.teal, C.sun, '#2456a6', '#f3a27a', '#8a3f7c', '#ef7d32', '#fbeed3', '#3e8f5a', '#a83a2a'];
const SAND = '#efbf7a', SAND2 = '#e2a862', CLAY = '#d8875a', CLAY2 = '#c4683f', ROCK = '#b8512f', ROCK2 = '#d06a3d', WOOD = '#7d4a2d', GREEN = '#3e8f5a';
const pad = (r = 2.3) => [O(r, SAND, 0, -0.1, 0, [1, 0.12, 0.9], 9)];
const layers = (n, r, y0, h) => rep(n, i => [Y(r * rnd(0.82, 1.08), r * rnd(0.86, 1.12), h, [ROCK, ROCK2, '#e08a52', CLAY2][i % 4], rnd(-0.1, 0.1), y0 + (i + 0.5) * h, 0, 8)]);

const side = {
  adobe: (s, a, b) => { const w = rnd(2.6, 3.6), h = rnd(2, 3); return [...pad(2.5), K(w, h, 2.8, CLAY, 0, h / 2, 0), K(w * 0.6, h * 0.55, 2, '#e29a6b', w * 0.15, h * 1.27, -0.2), ...rep(4, i => [Y(0.08, 0.08, 0.5, WOOD, (i - 1.5) * w / 4.5, h - 0.3, 1.5, 6, [H, 0, 0])]), K(0.08, 1.3, 0.8, a, -s * w / 2, 0.65, 0.5), K(0.7, 0.75, 0.08, b, 0, h * 0.55, 1.42), K(1.5, 0.08, 0.9, a, 0, h * 0.85, 1.8, [0.35, 0, 0])]; },
  stall: (s, a, b) => { const h = rnd(2.2, 2.8), n = int(5, 8); return [...pad(), ...[[-1.4, 1], [1.4, 1], [-1.4, -1], [1.4, -1]].map(([x, z]) => K(0.12, h, 0.12, WOOD, x, h / 2, z)), ...rep(n, i => [K(3.4 / n, 0.1, 2.6, i % 2 ? a : b, (i + 0.5) * 3.4 / n - 1.7, h + 0.1, 0, [0.18, 0, 0])]), K(2.9, 0.8, 1, WOOD, 0, 0.4, 0.5), ...rep(6, i => [V(0.24, 0.4, [a, b, C.sun][i % 3], i * 0.45 - 1.1, 1, 0.5)])]; },
  datepalm: (s, a, b) => { const h = rnd(3.4, 5.4), n = int(7, 10); return [...pad(1.6), ...rep(6, i => [Y(0.2, 0.27, h / 6, i % 2 ? '#a06a3f' : WOOD, Math.sin(i * 0.3) * 0.2, (i + 0.5) * h / 6, 0, 7)]), ...rep(n, i => { const t = i * TAU / n; return [V(0.26, 2.1, i % 2 ? GREEN : '#58a85f', 0.2 + Math.cos(t) * 0.85, h - 0.05, Math.sin(t) * 0.85, 4, [Math.sin(t) * 1.85, 0, -Math.cos(t) * 1.85])]; }), ...rep(5, i => [O(0.17, i % 2 ? a : b, 0.2 + Math.cos(i * 1.3) * 0.32, h - 0.45, Math.sin(i * 1.3) * 0.32, [1, 1, 1], 6)])]; },
  windtower: (s, a, b) => { const h = rnd(3.6, 5.6); return [...pad(2), K(1.7, h, 1.7, CLAY, 0, h / 2, 0), K(2, 0.2, 2, a, 0, h, 0), ...[-0.5, 0, 0.5].flatMap(x => [K(0.24, 0.9, 0.1, C.ink, x, h - 0.75, 0.84), K(0.1, 0.9, 0.24, C.ink, -s * 0.84, h - 0.75, x)]), [dome(0.8), b, [0, h + 0.1, 0]], V(0.1, 0.6, C.sun, 0, h + 1.1, 0), K(1.75, 0.22, 1.75, b, 0, h * 0.45, 0)]; },
  bigtent: (s, a, b) => { const h = rnd(2, 3), n = int(8, 12); return [...pad(2.6), ...rep(n, i => [[new THREE.ConeGeometry(2.1, h, 3, 1, false, i * TAU / n, TAU / n), i % 2 ? a : b, [0, h / 2, 0]]]), Y(0.05, 0.05, h + 0.9, WOOD, 0, h / 2 + 0.4, 0, 5), K(0.6, 0.3, 0.04, b, 0.32, h + 0.65, 0), K(0.9, 1, 0.1, C.ink, 0, 0.45, 1.75, [-0.4, 0, 0])]; },
  well: (s, a, b) => [...pad(1.9), Y(1, 1.05, 0.9, CLAY2, 0, 0.45, 0, 12), Y(0.8, 0.8, 0.05, '#2b9bc0', 0, 0.92, 0, 12), ...[-0.95, 0.95].map(x => K(0.14, 2.4, 0.14, WOOD, x, 1.2, 0)), ...canopy(1.5, rnd(0.6, 1.1), 2.7, a, b), Y(0.12, 0.12, 1.9, WOOD, 0, 2, 0, 8, [0, 0, H]), Y(0.22, 0.17, 0.35, a, 0, 1.3, 0)],
  saguaro: (s, a, b) => { const h = rnd(2.8, 4.8), k = rnd(0.45, 0.65); return [...pad(1.7), Y(0.42, 0.46, h, GREEN, 0, h / 2, 0, 9), [dome(0.42), GREEN, [0, h, 0]], ...[-1, 1].flatMap(d => { const y = h * (d > 0 ? k : k - 0.12), u = rnd(0.8, 1.6); return [Y(0.24, 0.24, 0.8, '#4a9d64', d * 0.65, y, 0, 8, [0, 0, H]), Y(0.24, 0.24, u, '#4a9d64', d * 1, y + u / 2, 0, 8), [dome(0.24), '#4a9d64', [d * 1, y + u, 0]], O(0.16, b, d * 1, y + u + 0.24, 0, [1, 1, 1], 6)]; }), O(0.22, a, 0, h + 0.44, 0, [1, 0.8, 1], 7)]; },
  arch: (s, a, b) => { const r = rnd(1.4, 1.9), k = rnd(1.4, 2); return [...pad(2.7), ...rep(9, i => { const t = i / 8 * Math.PI; return [R(rnd(0.65, 0.85), [ROCK, ROCK2, CLAY2][i % 3], Math.cos(t) * r, Math.sin(t) * r * k, 0)]; }), O(0.3, a, 0.3, 0.2, 0.6, [1.4, 0.7, 1], 6), O(0.25, b, -0.3, 0.2, 0.8, [1.4, 0.7, 1], 6)]; },
  hoodoo: (s, a, b) => { const n = int(4, 7); return [...pad(2.3), ...layers(n, rnd(0.8, 1.15), 0, 0.72), R(1.25, ROCK, 0, n * 0.72 + 0.4, 0, [1.25, 0.6, 1.1]), ...layers(int(2, 4), 0.55, 0, 0.6).map(([g, c, p, ...r]) => [g, c, [p[0] + s * 1.5, p[1], 0.6], ...r]), V(0.2, 0.5, GREEN, -s * 1.4, 0.25, 0.9, 5), O(0.12, a, -s * 1.4, 0.55, 0.9), O(0.12, b, -s * 1.1, 0.2, 1.1)]; },
  columns: (s, a, b) => [...pad(2.7), K(4, 0.3, 2.2, '#e8c79a', 0, 0.1, 0), ...rep(3, i => { const h = rnd(1.2, 4), x = (i - 1) * 1.4; return [Y(0.34, 0.4, h, '#f0d8b0', x, h / 2 + 0.25, 0, 10), K(0.95, 0.22, 0.95, i % 2 ? a : b, x, h + 0.35, 0), Y(0.42, 0.42, 0.12, b, x, 0.4, 0)]; }), Y(0.34, 0.36, 1.4, '#f0d8b0', 0.4, 0.45, 1.4, 10, [0, 0.4, H])],
  ribs: (s, a, b) => { const n = int(4, 6); return [...pad(2.6), Y(0.2, 0.2, n * 0.62, '#fbeed3', 0, 0.2, 0, 8, [H, 0, 0]), ...rep(n, i => [[ring(1.3 - Math.abs(i - n / 2) * 0.16, 0.1, Math.PI), '#fbeed3', [0, 0, (i - n / 2 + 0.5) * 0.6], [0, 0, 0], [1, rnd(1.3, 1.6), 1]]]), O(0.6, '#fbeed3', 0, 0.45, n * 0.31 + 0.5, [0.9, 0.75, 1.3]), K(0.06, 1.7, 0.06, WOOD, -s * 1.7, 0.8, 1.2), K(0.6, 0.35, 0.05, a, -s * 1.4, 1.45, 1.2), K(0.6, 0.1, 0.06, b, -s * 1.4, 1.45, 1.2)]; },
  moored: (s, a, b) => { const r = rnd(1.4, 1.9), y = rnd(4.4, 5.8), n = 10; return [...pad(1.8), ...rep(n, i => [[new THREE.SphereGeometry(r, 3, 9, i * TAU / n, TAU / n), i % 2 ? a : b, [0, y, 0], [0, 0, 0], [1, 1.15, 1]]]), V(r * 0.55, 0.9, b, 0, y - r * 1.2, 0, 10, [Math.PI, 0, 0]), K(0.9, 0.7, 0.9, WOOD, 0, y - r - 2, 0), ...[-0.4, 0.4].map(x => K(0.04, 1.4, 0.04, C.ink, x, y - r - 1.1, 0.3)), K(0.04, y - r - 2, 0.04, C.ink, 0, (y - r - 2) / 2, 0)]; },
  banners: (s, a, b) => { const n = int(3, 5); return [...pad(2.2), ...rep(n, i => { const h = rnd(2.6, 4.6), x = i * 0.95 - (n - 1) * 0.475, c = i % 2 ? a : b; return [Y(0.05, 0.07, h, WOOD, x, h / 2, 0, 5), K(0.6, rnd(1, 1.8), 0.05, c, x + 0.32, h - 0.9, 0), V(0.12, 0.3, C.sun, x, h + 0.1, 0, 6)]; }), O(0.4, '#c9a06a', -s * 1.2, 0.3, 0.9), O(0.4, '#c9a06a', -s * 0.6, 0.3, 1.1)]; },
};
const stretch = (name, sky, sea, deck, rail, line, kinds) => ({ name, sky, sea, deck, rail, line, build: pickKinds(side, kinds) });
const stretches = [
  stretch('Market town', ['#2fa3c7', '#a5dcd8', '#ffeec2'], SAND, ['#f1cf98', '#e6be82', '#f6dcae'], CLAY, C.red, 'adobe stall windtower well'),
  stretch('Palm oasis', ['#35a5b4', '#b5e2c8', '#fff0b8'], '#e6c077', ['#e9d09c', '#dcc088', '#f1ddb2'], '#3e8f5a', C.teal, 'datepalm bigtent well stall'),
  stretch('Painted dunes', ['#4a9fcf', '#d6dcc8', '#ffd9a0'], '#f0b066', ['#f2b878', '#e8a865', '#f7c78e'], '#8a3f7c', '#fbeed3', 'saguaro ribs bigtent hoodoo'),
  stretch('Red canyon', ['#4f86c0', '#e8c0a0', '#ffb070'], '#cf6d42', ['#d98458', '#cc7449', '#e2946a'], '#fbeed3', C.sun, 'arch hoodoo saguaro ribs'),
  stretch('Old ruins', ['#5a5fa6', '#e59c86', '#ff9450'], '#d9925a', ['#e0b486', '#d2a273', '#e9c49b'], '#2456a6', C.teal, 'columns arch windtower datepalm'),
  stretch('Balloon field', ['#5b2f6e', '#d9566a', '#ffb04a'], '#c4704e', ['#cf8a66', '#c07a58', '#dc9b77'], C.sun, '#fbeed3', 'moored columns adobe banners'),
];

const solids = {
  ...pickKinds(SOLID, 'crates barrel sign drum cases'),
  cactus: (a, b) => [[Y(0.65, 0.5, 0.65, a, 0, 0.33, 0, 12), Y(0.7, 0.7, 0.14, b, 0, 0.62, 0, 12), Y(0.36, 0.4, 1.4, GREEN, 0, 1.35, 0, 9), [dome(0.36), GREEN, [0, 2.05, 0]], ...[-1, 1].flatMap(k => [Y(0.17, 0.17, 0.55, '#4a9d64', k * 0.5, 1.3 + k * 0.12, 0, 7, [0, 0, H]), Y(0.17, 0.17, 0.6, '#4a9d64', k * 0.75, 1.55 + k * 0.12, 0, 7), O(0.13, b, k * 0.75, 1.92 + k * 0.12, 0, [1, 1, 1], 6)])], 2.38],
  scorpion: (a, b) => [[O(0.62, a, 0, 0.55, 0, [1, 0.6, 1.15], 11), O(0.4, a, 0, 0.55, 0.6, [1.1, 0.65, 0.8], 9), ...rep(6, i => { const t = i * 0.42; return [O(0.25 - i * 0.018, i % 2 ? a : b, 0, 0.6 + Math.sin(t) * 1.3, -0.6 - Math.sin(t * 1.5) * 0.45 + i * 0.14, [1, 1, 1], 7)]; }), V(0.13, 0.42, C.ink, 0, 1.75, 0.35, 6, [2, 0, 0]), ...[-1, 1].flatMap(k => [O(0.1, '#fff', k * 0.17, 0.83, 0.8, [1, 1, 1], 6), O(0.05, C.ink, k * 0.17, 0.84, 0.89, [1, 1, 1], 5), Y(0.09, 0.09, 0.6, a, k * 0.65, 0.55, 0.65, 6, [0, 0, k * 1.1]), O(0.3, b, k * 0.92, 0.62, 0.8, [0.75, 0.75, 1.2], 8), ...[-0.3, 0.05, 0.4].map(z => Y(0.06, 0.04, 0.75, a, k * 0.75, 0.33, z - 0.1, 5, [0, 0, k * 0.8]))])], 0.92],
  urns: (a, b) => [[...[[-0.5, 0.95, a, b], [0.5, 0.75, b, a]].flatMap(([x, k, c, d]) => [O(0.5 * k + 0.1, c, x, 0.62 * k, 0, [1, 1.05, 1], 11), Y(0.2, 0.3, 0.5 * k, c, x, 1.3 * k, 0), Y(0.32, 0.26, 0.12, d, x, 1.55 * k, 0), Y(0.56 * k + 0.06, 0.56 * k + 0.06, 0.14, d, x, 0.65 * k, 0, 14)]), O(0.32, CLAY2, 0.05, 0.3, 0.5, [1, 1, 1], 8)], 1.54, 0, -0.5],
  rugs: (a, b) => [[...[[-0.5, 0.36, a, b], [0.5, 0.36, b, a], [0, 1.02, C.sun, a]].flatMap(([x, y, c, d]) => [Y(0.4, 0.4, 1.5, c, x, y, 0, 12, [H, 0, 0]), Y(0.24, 0.24, 1.53, '#fbeed3', x, y, 0, 10, [H, 0, 0]), Y(0.42, 0.42, 0.18, d, x, y, 0.45, 12, [H, 0, 0]), Y(0.42, 0.42, 0.18, d, x, y, -0.45, 12, [H, 0, 0])])], 1.42],
  camel: (a, b) => [[O(0.72, '#d9a15f', 0, 0.75, -0.1, [1.05, 0.8, 1.1], 12), O(0.42, '#d9a15f', 0, 1.42, -0.3, [0.9, 1, 0.9], 9), Y(0.17, 0.24, 1.25, '#d9a15f', 0, 1.4, 0.7, 8, [0.35, 0, 0]), O(0.3, '#e3b06f', 0, 2.05, 1, [0.85, 0.8, 1.35], 9), ...[-1, 1].flatMap(k => [O(0.08, C.ink, k * 0.21, 2.15, 1.1, [1, 1, 1], 6), V(0.08, 0.24, '#d9a15f', k * 0.2, 2.35, 0.8, 5), K(0.3, 0.3, 1, '#c98f50', k * 0.6, 0.15, 0.2)]), K(1.5, 0.12, 0.9, a, 0, 1.2, 0.05), K(1.56, 0.5, 0.14, b, 0, 1, 0.45)], 1.8],
  boulder: (a, b) => [[[new THREE.DodecahedronGeometry(0.98, 1), ROCK2, [0, 0, 0]], ...rep(8, i => [O(0.24, i % 4 ? ROCK : (i % 8 ? a : b), Math.sin(i * 2.4) * 0.78, Math.cos(i * 1.7) * 0.78, Math.sin(i * 1.7) * Math.cos(i * 2.4) * 0.78, [1, 1, 1], 6)])], 0, 0.95],
  tumbleweed: (a, b) => [[...rep(9, i => [[ring(0.88, 0.055), ['#c08a4a', '#a87439', '#d6a565'][i % 3], [0, 0, 0], [i * 0.7, i * 1.1, i]]]), O(0.4, '#a87439'), O(0.13, a, 0.5, 0.5, 0.3), O(0.13, b, -0.5, -0.4, 0.4)], 0, 0.95],
  brazier: (a, b) => [[...rep(3, i => [K(0.12, 1.3, 0.12, C.ink, Math.cos(i * 2.09) * 0.45, 0.6, Math.sin(i * 2.09) * 0.45, [Math.sin(i * 2.09) * 0.3, 0, -Math.cos(i * 2.09) * 0.3])]), Y(0.85, 0.5, 0.5, a, 0, 1.2, 0, 12), Y(0.9, 0.9, 0.12, b, 0, 1.45, 0, 12), V(0.55, 1.1, lit('#ff8a3c', 1.3), 0, 2, 0, 7), V(0.32, 0.8, lit('#ffd25a', 1.4), 0.12, 1.95, 0.3, 6)], 0],
  spices: (a, b) => [[...[[-0.55, 0.1, a], [0.55, 0.1, b], [0, -0.45, C.sun], [0, 0.6, '#ef7d32']].flatMap(([x, z, c]) => [Y(0.5, 0.42, 0.7, '#c9a06a', x, 0.35, z, 10), Y(0.53, 0.53, 0.1, WOOD, x, 0.7, z, 10), V(0.44, 0.6, c, x, 1.02, z, 10)])], 1.25],
  tortoise: (a, b) => [[[dome(0.92), a, [0, 0.4, 0], [0, 0, 0], [1, 1.05, 1.1]], ...rep(7, i => [Y(0.22, 0.26, 0.12, b, i ? Math.cos(i * 1.047) * 0.55 : 0, i ? 1.06 : 1.36, i ? Math.sin(i * 1.047) * 0.6 : 0, 6, i ? [Math.sin(i * 1.047) * 0.6, 0, -Math.cos(i * 1.047) * 0.6] : [0, 0, 0])]), Y(0.98, 0.98, 0.16, b, 0, 0.42, 0, 14), O(0.34, '#8fb56a', 0, 0.75, 1.15, [1, 1, 1.1], 9), ...[-1, 1].flatMap(k => [O(0.07, C.ink, k * 0.17, 0.86, 1.42, [1, 1, 1], 5), O(0.26, '#8fb56a', k * 0.72, 0.2, 0.6, [1, 0.8, 1.2], 7), O(0.26, '#8fb56a', k * 0.72, 0.2, -0.6, [1, 0.8, 1.2], 7)])], 1.42],
};

function deck(st, len) {
  const tone = bag([...st.deck, ...st.deck]), n = Math.round(len / 1.5), d = len / n;
  return [...rep(n, i => { const cut = rnd(-1.6, 1.6), z = (i + 0.5) * d - len / 2; return [[-4.15, cut], [cut, 4.15]].map(([l, r]) => K(r - l - 0.05, 0.3, d - 0.05, new THREE.Color(tone()).multiplyScalar(rnd(0.95, 1.04)), (l + r) / 2, -0.15, z)); }), K(8.1, 0.2, len, '#b98552', 0, -0.17, 0), ...laneMarks(st.line, len, 0.14),
    ...[-1, 1].flatMap(s => rep(Math.floor(len / 1.8), i => [K(0.45, rnd(0.4, 0.85), 1.5, i % 4 ? '#d9a470' : st.rail, s * 4.2, 0.2, (i + 0.5) * 1.8 - len / 2, [0, rnd(-0.06, 0.06), 0])]))];
}
const marks = () => rep(24, i => [O(rnd(1.5, 6), i % 2 ? '#ffe0a8' : '#d99a5c', (Math.random() < 0.5 ? -1 : 1) * (13 + Math.random() ** 1.5 * 50), -0.5, rnd(-18, 18), [1.7, rnd(0.08, 0.2), 0.8], 8)]);
function land() {
  const out = clouds(7, '#fff8e8');
  for (let i = 0; i < 15; i++) { // flat-topped mesas in two bands of rock
    const x = -160 + i * 48 + rnd(-14, 14), h = rnd(26, 58), w = rnd(16, 42), z = -298 + (i % 3) * 2, c = ['#c8694a', '#b3553d', '#d98260'][i % 3];
    out.push(K(w, h, 0.1, c, x, h / 2 - 56, z), K(w * 1.06, h * 0.1, 0.1, '#e8a070', x, h * 0.78 - 56, z + 0.2), hill(w * 0.95, h * 0.45, 9, c, x, -56, z + 0.1));
  }
  for (let i = 0; i < 9; i++) out.push(hill(rnd(50, 90), rnd(16, 26), 24, i % 2 ? '#eeb070' : '#e2a060', -160 + i * 85, -58, -288 + i * 0.2));
  for (const [x, y, r, a, b] of [[250, 34, 9, C.red, C.sun], [310, 52, 6, C.teal, '#fbeed3'], [365, 28, 11, '#8a3f7c', '#ef7d32'], [420, 58, 5, '#2456a6', C.sun], [440, 22, 7, '#3e8f5a', C.red]]) out.push(flat(r, 28, a, x, y, -286, [1, 1.12, 1]), flat(r, 28, b, x, y, -285.8, [0.55, 1.12, 1]), flat(r, 28, a, x, y, -285.6, [0.2, 1.12, 1]), K(r * 0.5, r * 0.4, 0.1, WOOD, x, y - r * 1.65, -286));
  return out;
}
function finish() {
  const n = 16;
  return [Y(7, 7.4, 0.5, '#d9a470', 0, -0.15, -7, 18), K(4, 0.15, 5, C.sun, 0, 0.12, 1.2), ...rep(n, i => [[new THREE.SphereGeometry(6, 3, 14, i * TAU / n, TAU / n), [C.red, C.sun, C.teal, '#fbeed3'][i % 4], [0, 13.4, -9], [0, 0, 0], [1, 1.1, 1]]]), V(3.6, 4, C.red, 0, 6.6, -9, 16, [Math.PI, 0, 0]),
    K(4, 1.7, 3, WOOD, 0, 1.2, -9), K(4.3, 0.3, 3.3, C.sun, 0, 2.1, -9), K(1.3, 1.5, 0.1, C.ink, 0, 1, -7.45), ...[-1.8, 1.8].flatMap(x => [-1.2, 1.2].map(z => K(0.08, 3.4, 0.08, C.ink, x, 3.7, z - 9))), V(0.6, 1.5, lit('#ffb03c', 1.4), 0, 4, -9, 7),
    ...[-5.4, 5.4].flatMap(x => [K(0.14, 4, 0.14, WOOD, x, 2, -3), K(1.4, 0.7, 0.05, C.red, x + 0.75, 3.6, -3), O(0.6, '#c9a06a', x, 0.4, -4)])];
}

export default {
  id: 'desert', name: 'Desert canyon', ride: 'balloon', paint, stretches, solids, deck, marks, land, finish,
  groundY: -0.35, sideY: -0.25,
  disc: { colour: '#fff3c4', r: 19, from: [-40, 40], to: [-14, -20] },
  light: { sun: ['#ffeec4', '#ff9a5c'], power: [2.5, 2.1], glow: ['#fff3da', '#f0b8c0'], under: '#d89a66' },
  tune: { scale: [0, 1, 4, 5, 8], beat: 0.16, low: -3, voices: ['square', 'triangle', 'square'] },
  hat: '#e2b366',
  look: {
    top: ['#fbeed3', C.teal], arms: '#fbeed3', legs: '#a83a2a', shins: '#a83a2a', shoes: WOOD, cape: [C.red, C.sun], capeWidth: 0.8,
    wear: [Y(0.72, 0.72, 0.06, '#e2b366', 0, 2.42, 0, 18), Y(0.3, 0.38, 0.32, '#e2b366', 0, 2.58, 0, 14), Y(0.385, 0.39, 0.1, C.red, 0, 2.48, 0, 14), Y(0.27, 0.32, 0.18, C.red, 0, 1.99, 0), K(0.42, 0.42, 0.22, WOOD, 0.42, 1.15, 0.05)],
  },
  icon: '<path d="M24 1c9 0 14 6 14 12 0 5-5 8-9 11H19c-4-3-9-6-9-11C10 7 15 1 24 1z" fill="#e8412f"/><path d="M24 1c4 0 6 6 6 12 0 5-2 8-3 11h-6c-1-3-3-6-3-11 0-6 2-12 6-12z" fill="#ffc94d"/><path d="M20 26h8v5h-8z" fill="#7d4a2d"/>',
};
