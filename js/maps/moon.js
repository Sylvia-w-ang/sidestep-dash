// Moon base: metal walkways over violet dust, from the landing bay to the launch pad under a ringed planet.
import { THREE, C, TAU, H, LANE, ring, dome, canopy, rnd, int, bag, lit, K, Y, O, V, R, rep, pickKinds, flat, hill, clouds, stars, laneMarks } from '../shapes.js';
import { SOLID } from '../props.js';

const paint = ['#ff6a4d', '#1fb8b0', '#ffd057', '#4a7bea', '#ffa7c4', '#9a63d8', '#ff9a3c', '#f4f1ff', '#6fd86a', '#d8437c'];
const DUST = '#b9a4d6', DUST2 = '#a48cc6', METAL = '#d9d6ec', METAL2 = '#aeb0d0', DARK = '#29234d', GLASS = '#a6f0ee';
const plot = (r = 2.3) => [O(r, DUST, 0, -0.1, 0, [1, 0.12, 0.9], 9)];
const shard = (h, r, c, x, z, t = 0.18) => [new THREE.CylinderGeometry(0.02, r, h * 0.35, 5), c, [x, h * 0.82, z], [rnd(-t, t), 0, rnd(-t, t)]];

const side = {
  dome: (s, a, b) => { const r = rnd(1.4, 2.1); return [...plot(2.6), Y(r + 0.12, r + 0.25, 0.6, METAL, 0, 0.3, 0, 16), [dome(r), lit(GLASS, 1.05), [0, 0.6, 0]], ...rep(3, i => [[ring(r + 0.02, 0.05, Math.PI), a, [0, 0.6, 0], [0, i * 1.05, 0]]]), Y(0.3, 0.3, 0.3, b, 0, r + 0.65, 0), K(0.5, 1, 0.8, b, -s * (r + 0.1), 0.5, 0.3)]; },
  bigdish: (s, a, b) => { const h = rnd(2, 3.4), r = rnd(1.3, 1.9); return [...plot(), ...rep(3, i => [K(0.13, h, 0.13, METAL2, Math.cos(i * 2.09) * 0.45, h / 2, Math.sin(i * 2.09) * 0.45, [Math.sin(i * 2.09) * -0.2, 0, Math.cos(i * 2.09) * 0.2])]), Y(r, 0.35, 0.75, a, 0, h + 0.4, 0.2, 18, [0.95, 0, -s * 0.3]), Y(r * 0.86, r * 0.86, 0.05, '#f4f1ff', -s * 0.1, h + 0.6, 0.5, 18, [0.95, 0, -s * 0.3]), K(0.07, 1.3, 0.07, DARK, -s * 0.25, h + 1, 0.95, [0.95, 0, -s * 0.3]), O(0.18, lit(b, 1.5), -s * 0.4, h + 1.35, 1.4)]; },
  crystals: (s, a, b) => [...plot(2.5), ...rep(int(4, 7), i => { const h = rnd(1.2, 4.4), r = rnd(0.28, 0.55), x = (i % 3 - 1) * 1, z = Math.floor(i / 3) * 0.9 - 0.5, t = [rnd(-0.22, 0.22), 0, rnd(-0.25, 0.25)], c = lit(i % 2 ? a : b, 1.25); return [Y(r, r * 0.8, h, c, x, h / 2, z, 5, t), V(r, r * 1.6, c, x - Math.sin(t[2]) * (h / 2 + r * 0.7), h + r * 0.7, z + Math.sin(t[0]) * (h / 2 + r * 0.7), 5, t)]; })],
  crater: (s, a, b) => { const r = rnd(1.3, 1.8); return [...plot(2.8), ...rep(12, i => [R(rnd(0.4, 0.65), i % 2 ? DUST : DUST2, Math.cos(i * TAU / 12) * r, 0.2, Math.sin(i * TAU / 12) * r, [1.2, 0.8, 1.1])]), Y(r * 0.8, r * 0.8, 0.1, '#6d5a96', 0, 0.12, 0, 14), R(0.5, lit(a, 1.3), 0, 0.5, 0), Y(0.04, 0.04, 1.8, METAL, s * 0.9, 1.2, 0.4, 5), K(0.65, 0.4, 0.04, b, s * 0.9 + 0.35, 1.9, 0.4)]; },
  solar: (s, a, b) => { const n = int(2, 4), t = rnd(0.5, 0.9); return [...plot(2.4), ...rep(n, i => { const x = (i - (n - 1) / 2) * 1.2; return [K(0.12, 1.3, 0.12, METAL2, x, 0.65, 0), K(1.08, 0.08, 1.9, a, x, 1.4, 0, [t, 0, 0]), ...rep(6, j => [K(0.44, 0.09, 0.52, '#2c4f9e', x + (j % 2 - 0.5) * 0.5, 1.44 - (Math.floor(j / 3) * 0), 0, [t, 0, 0], [1, 1, 3.2])]).slice(0, 2), K(1.08, 0.1, 0.07, b, x, 1.45, 0, [t, 0, 0])]; })]; },
  lander: (s, a, b) => { const h = rnd(1.2, 2); return [...plot(2.4), ...rep(4, i => { const c = Math.cos(i * H + 0.78), z = Math.sin(i * H + 0.78); return [K(0.1, 1.7, 0.1, METAL2, c * 1.25, 0.7, z * 1.25, [z * -0.5, 0, c * 0.5]), Y(0.3, 0.3, 0.1, a, c * 1.6, 0.08, z * 1.6)]; }), Y(1, 1.2, 0.85, a, 0, 1.4, 0, 8), Y(0.7, 0.95, h, METAL, 0, 1.8 + h / 2, 0, 8), [dome(0.7), b, [0, 1.8 + h, 0]], Y(0.24, 0.24, 0.08, lit('#ffe08a', 1.4), 0, 2 + h * 0.5, 0.85, 12, [H, 0, 0]), V(0.5, 0.6, DARK, 0, 0.8, 0, 10)]; },
  beacon: (s, a, b) => { const h = rnd(3.4, 6), n = 5; return [...plot(1.6), ...rep(n, i => [Y(0.36 - i * 0.05, 0.4 - i * 0.05, h / n, i % 2 ? a : METAL, 0, (i + 0.5) * h / n, 0, 10)]), [ring(0.65, 0.07), lit(b, 1.4), [0, h, 0], [H, 0, 0]], O(0.33, lit(b, 1.6), 0, h + 0.25, 0), ...rep(3, i => [K(0.07, 1.2, 0.07, METAL2, Math.cos(i * 2.09) * 0.6, 0.5, Math.sin(i * 2.09) * 0.6, [Math.sin(i * 2.09) * -0.7, 0, Math.cos(i * 2.09) * 0.7])])]; },
  tubefarm: (s, a, b) => { const n = int(2, 3); return [...plot(2.6), ...rep(n, i => [Y(0.62, 0.62, 3.2, lit(GLASS, 1.02), 0, 0.6 + i * 1.3, 0, 14, [0, 0, H]), ...[-1.6, 1.6].map(x => Y(0.7, 0.7, 0.22, a, x, 0.6 + i * 1.3, 0, 14, [0, 0, H])), ...rep(5, j => [O(0.3, j % 2 ? '#58b85f' : '#7fd86a', j * 0.55 - 1.1, 0.62 + i * 1.3, 0.38, [1, 1, 1], 7), O(0.1, b, j * 0.55 - 1.1, 0.85 + i * 1.3, 0.62, [1, 1, 1], 6)])]), ...[-1.6, 1.6].map(x => K(0.16, n * 1.3, 0.16, METAL2, x, n * 0.65, -0.5))]; },
  drill: (s, a, b) => { const h = rnd(3.2, 4.6); return [...plot(2.2), ...[[-0.9, -0.7], [0.9, -0.7], [-0.9, 0.7], [0.9, 0.7]].map(([x, z]) => K(0.14, h, 0.14, a, x * 0.7, h / 2, z * 0.7, [z * 0.12, 0, -x * 0.12])), K(1.1, 0.7, 1.1, b, 0, h, 0), Y(0.18, 0.18, h * 0.7, METAL, 0, h * 0.55, 0), ...rep(4, i => [Y(0.4 - i * 0.03, 0.3, 0.16, METAL2, 0, 0.5 + i * 0.42, 0, 9, [0.25, 0, 0])]), V(0.32, 0.6, METAL, 0, 0.3, 0, 8, [Math.PI, 0, 0]), R(0.45, lit(b, 1.2), -s * 1.4, 0.3, 0.8), R(0.35, lit(a, 1.2), -s * 0.9, 0.25, 1.2)]; },
  tanks: (s, a, b) => { const n = int(2, 4); return [...plot(2.5), ...rep(n, i => { const x = (i - (n - 1) / 2) * 1.1, h = rnd(1.2, 2.4), c = i % 2 ? a : b; return [Y(0.48, 0.48, h, METAL, x, h / 2 + 0.3, 0, 12), [dome(0.48), c, [x, h + 0.3, 0]], Y(0.5, 0.5, 0.2, c, x, h * 0.45, 0, 12)]; }), Y(0.09, 0.09, n * 1.1, DARK, 0, 0.5, 0.55, 7, [0, 0, H])]; },
  habitat: (s, a, b) => { const n = int(2, 4); return [...plot(2.6), ...rep(n, i => [K(2.8 - i * 0.25, 1.05, 2.4, i % 2 ? METAL : METAL2, (i % 2 - 0.5) * 0.4, 0.7 + i * 1.12, 0), K(2.9 - i * 0.25, 0.14, 2.5, i % 2 ? a : b, (i % 2 - 0.5) * 0.4, 1.26 + i * 1.12, 0), ...[-0.7, 0, 0.7].map(x => Y(0.24, 0.24, 0.06, lit('#ffe08a', 1.4), x + (i % 2 - 0.5) * 0.4, 0.72 + i * 1.12, 1.22, 10, [H, 0, 0]))]), K(0.05, 1.3, 0.05, DARK, 0.6, n * 1.12 + 0.8, 0), O(0.12, lit(a, 1.6), 0.6, n * 1.12 + 1.45, 0)]; },
  gantry: (s, a, b) => { const h = rnd(5, 7), n = 6; return [...plot(2), ...[[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]].map(([x, z]) => K(0.13, h, 0.13, a, x, h / 2, z)), ...rep(n, i => [K(1.2, 0.09, 1.2, i % 2 ? b : METAL, 0, (i + 1) * h / n, 0), K(1.5, 0.07, 0.07, METAL2, 0, (i + 0.5) * h / n, 0.57, [0, 0, i % 2 ? 0.75 : -0.75])]), K(1.9, 0.25, 0.4, b, -s * 0.8, h * 0.75, 0), O(0.2, lit('#ff6a4d', 1.7), 0, h + 0.25, 0)]; },
};
const stretch = (name, sky, sea, deck, rail, line, kinds) => ({ name, sky, sea, deck, rail, line, build: pickKinds(side, kinds) });
const stretches = [
  stretch('Landing bay', ['#1c1f58', '#4a3f94', '#c777b8'], '#b39ad2', ['#c9c7e2', '#bab8d8', '#d7d5ec'], '#ff6a4d', '#ff6a4d', 'lander gantry habitat tanks'),
  stretch('Dome gardens', ['#16285e', '#2f6296', '#8fd0b4'], '#9fb2c8', ['#bcd8d2', '#aacac4', '#cce4de'], '#1fb8b0', '#d8437c', 'dome tubefarm solar beacon'),
  stretch('Crater field', ['#2a1c58', '#74428c', '#f08f96'], '#c49abc', ['#d2b4cc', '#c4a4be', '#dfc4d9'], '#ffd057', '#4a7bea', 'crater bigdish solar lander'),
  stretch('Crystal mine', ['#1a1550', '#4f35a0', '#a86ee0'], '#8f7fce', ['#a89ade', '#988ad2', '#b8abe8'], '#1fb8b0', '#ffd057', 'crystals drill crater tubefarm'),
  stretch('Signal station', ['#101c50', '#2b4b9c', '#6fa0dc'], '#8a9cd0', ['#9fb0de', '#8fa0d0', '#b0c0e8'], '#ff9a3c', '#f4f1ff', 'bigdish beacon crystals tanks'),
  stretch('Launch pad', ['#150f3c', '#4c2470', '#d85a7c'], '#94709c', ['#b7a0be', '#a88fb0', '#c6b1cc'], '#ffd057', '#ffd057', 'gantry habitat drill dome'),
];

const solids = {
  ...pickKinds(SOLID, 'crates barrel sign cases'),
  rover: (a, b) => [[K(1.4, 0.4, 1.3, a, 0, 0.72, 0), K(0.9, 0.5, 0.7, METAL, 0, 1.12, -0.15), K(0.7, 0.3, 0.05, lit(GLASS, 1.1), 0, 1.15, 0.22), ...[-1, 1].flatMap(k => [-0.5, 0.1, 0.65].flatMap(z => [Y(0.3, 0.3, 0.22, DARK, k * 0.8, 0.3, z, 12, [0, 0, H]), Y(0.13, 0.13, 0.25, b, k * 0.8, 0.3, z, 8, [0, 0, H])])), Y(0.03, 0.03, 0.9, METAL2, 0.5, 1.6, -0.4, 5), O(0.1, lit(b, 1.6), 0.5, 2.08, -0.4)], 1.38],
  crystal: (a, b) => [[...rep(5, i => { const h = [1.9, 1.2, 1.4, 0.8, 0.9][i], x = [0, -0.55, 0.55, -0.85, 0.85][i], t = [0, 0.3, -0.3, 0.6, -0.6][i], c = lit(i % 2 ? b : a, 1.2); return [Y(0.3, 0.24, h, c, x, h / 2, 0, 5, [0, 0, t]), V(0.3, 0.45, c, x - Math.sin(t) * (h / 2 + 0.2), h / 2 + Math.cos(t) * (h / 2 + 0.2), 0, 5, [0, 0, t])]; }), O(0.8, DUST, 0, 0.05, 0, [1.1, 0.35, 0.8])], 0],
  critter: (a, b) => [[O(0.78, a, 0, 0.8, 0, [1.05, 1, 0.9], 13), O(0.34, '#fff', 0, 1.05, 0.55, [1, 1, 0.75], 11), O(0.17, C.ink, 0, 1.05, 0.76, [1, 1, 0.6], 9), ...[-1, 1].flatMap(k => [Y(0.05, 0.07, 0.5, a, k * 0.35, 1.7, 0, 6, [0, 0, -k * 0.35]), O(0.15, lit(b, 1.3), k * 0.45, 1.97, 0, [1, 1, 1], 8), O(0.24, b, k * 0.42, 0.14, 0.3, [1, 0.6, 1.4], 8), O(0.2, a, k * 0.85, 0.75, 0.15, [1.3, 0.7, 0.8], 8)]), ...rep(5, i => [O(0.13, b, Math.sin(i * 1.3) * 0.5, 1.25 - i * 0.08, -0.55, [1, 1, 0.5], 6)]), K(0.4, 0.07, 0.06, C.ink, 0, 0.58, 0.68)], 1.58],
  airtanks: (a, b) => [[...[[-0.55, 1.5, a], [0, 1.8, b], [0.55, 1.35, a]].flatMap(([x, h, c]) => [Y(0.29, 0.29, h, c, x, h / 2 + 0.05, 0, 12), [dome(0.29), c, [x, h + 0.05, 0]], Y(0.09, 0.09, 0.18, METAL2, x, h + 0.38, 0, 7), Y(0.3, 0.3, 0.15, '#f4f1ff', x, h * 0.6, 0, 12)]), K(1.8, 0.14, 0.7, DARK, 0, 0.7, 0), K(1.9, 0.12, 0.9, DARK, 0, 0.06, 0)], 0],
  robot: (a, b) => [[K(1.1, 0.95, 0.8, a, 0, 1.05, 0), K(0.75, 0.55, 0.6, METAL, 0, 1.87, 0), K(0.55, 0.22, 0.05, lit(GLASS, 1.3), 0, 1.9, 0.31), Y(0.03, 0.03, 0.35, DARK, 0, 2.3, 0, 5), O(0.1, lit(b, 1.6), 0, 2.5, 0), ...[-1, 1].flatMap(k => [Y(0.11, 0.11, 0.8, METAL2, k * 0.72, 1, 0.1, 8, [-0.35, 0, k * 0.2]), O(0.18, b, k * 0.8, 0.6, 0.28), K(0.36, 0.55, 0.75, DARK, k * 0.36, 0.28, 0), K(0.4, 0.14, 0.8, b, k * 0.36, 0.3, 0)]), ...rep(3, i => [O(0.09, lit([b, '#ffd057', '#6fd86a'][i], 1.3), i * 0.26 - 0.26, 1.15, 0.41, [1, 1, 0.5], 6)])], 0],
  meteor: (a, b) => [[[new THREE.DodecahedronGeometry(0.95, 1), '#75609c', [0, 0, 0]], ...rep(10, i => [O(0.22, i % 3 ? '#5b4a82' : lit(i % 2 ? a : b, 1.4), Math.sin(i * 2.4) * 0.78, Math.cos(i * 1.7) * 0.78, Math.sin(i * 1.7) * Math.cos(i * 2.4) * 0.78, [1, 1, 1], 6)])], 0, 0.95],
  probe: (a, b) => [[Y(0.42, 0.42, 0.9, a, 0, 1.15, 0, 8), ...[-1, 1].flatMap(k => [K(0.75, 0.62, 0.06, '#2c4f9e', k * 0.92, 1.15, 0), K(0.8, 0.07, 0.08, b, k * 0.92, 1.15, 0.01), K(0.07, 0.66, 0.08, b, k * 0.92, 1.15, 0.01)]), Y(0.5, 0.15, 0.25, METAL, 0, 1.72, 0, 14), ...rep(3, i => [K(0.09, 0.9, 0.09, METAL2, Math.cos(i * 2.09) * 0.4, 0.4, Math.sin(i * 2.09) * 0.4, [Math.sin(i * 2.09) * -0.3, 0, Math.cos(i * 2.09) * 0.3])])], 1.85],
  helmet: (a, b) => [[O(0.95, '#f4f1ff', 0, 1, 0, [1, 1, 1], 14), O(0.75, '#ffb347', 0, 1.05, 0.38, [0.98, 0.8, 0.85], 13), Y(0.78, 0.85, 0.24, a, 0, 0.15, 0, 16), K(0.24, 0.1, 1.5, b, 0, 1.93, -0.05), ...[-1, 1].map(k => Y(0.26, 0.26, 0.2, a, k * 0.94, 1, 0, 12, [0, 0, H]))], 1.97],
  rockflag: (a, b) => [[R(0.75, DUST2, -0.25, 0.45, 0, [1.2, 0.85, 1]), R(0.5, DUST, 0.6, 0.3, 0.25, [1.1, 0.8, 1]), Y(0.04, 0.04, 1.8, METAL, 0, 1.7, 0, 5), K(0.95, 0.6, 0.04, a, 0.49, 2.3, 0), Y(0.17, 0.17, 0.06, b, 0.49, 2.3, 0, 12, [H, 0, 0])], 0],
};

function deck(st, len) {
  const tone = bag([...st.deck, ...st.deck]), n = Math.round(len / 3), d = len / n;
  return [...rep(n, i => [-1, 0, 1].flatMap(k => { const z = (i + 0.5) * d - len / 2; return [K(2.68, 0.3, d - 0.08, new THREE.Color(tone()).multiplyScalar(rnd(0.95, 1.04)), k * 2.73, -0.15, z), ...(Math.random() < 0.25 ? [K(1.5, 0.03, 0.7, METAL2, k * 2.73 + rnd(-0.3, 0.3), 0.005, z)] : [])]; })), K(8.2, 0.2, len, DARK, 0, -0.18, 0), ...laneMarks(lit(st.line, 1.15), len, 0.14),
    ...[-1, 1].flatMap(s => [K(0.3, 0.35, len, METAL2, s * 4.2, 0.05, 0), K(0.12, 0.1, len, lit(st.rail, 1.35), s * 4.2, 0.27, 0), ...rep(Math.floor(len / 6), i => [Y(0.12, 0.16, 0.9, METAL, s * 4.2, 0.5, i * 6 - len / 2 + 3, 8), O(0.17, lit(st.rail, 1.5), s * 4.2, 1.02, i * 6 - len / 2 + 3, [1, 1, 1], 8)])])];
}
const marks = () => rep(22, i => { const x = (Math.random() < 0.5 ? -1 : 1) * (12 + Math.random() ** 1.5 * 48), z = rnd(-18, 18), r = rnd(0.8, 3); return i % 2 ? [[ring(r, r * 0.16), DUST, [x, -0.35, z], [H, 0, 0]], Y(r * 0.9, r * 0.9, 0.05, '#7f6ba6', x, -0.33, z, 14)] : [R(rnd(0.3, 1.1), i % 4 ? DUST2 : DUST, x, -0.2, z, [1.3, 0.8, 1])]; });
function land() {
  const out = stars(170);
  // The ringed planet, its band shading, and two small neighbours that drift in later.
  out.push(flat(34, 44, '#4a7bea', 74, 44, -335), flat(34, 44, '#5f90f2', 70, 48, -334.8, [0.84, 0.82, 1]), flat(20, 30, '#8ab4ff', 64, 55, -334.6, [0.8, 0.55, 1]), [new THREE.RingGeometry(42, 54, 60), '#ffd9a0', [74, 44, -334], [0, 0, 0.35], [1, 0.24, 1]], [new THREE.CircleGeometry(33.6, 40, 0.35, Math.PI), '#5f90f2', [74, 44, -333.8]],
    flat(13, 28, '#ff9a7c', 255, 62, -335), flat(9, 24, '#ffb79c', 252, 65, -334.8), flat(8, 24, '#8fe0c4', 338, 40, -335), flat(19, 32, '#c98be0', 405, 66, -335), flat(14, 28, '#dba6ec', 401, 70, -334.8));
  for (let i = 0; i < 20; i++) { const x = -170 + i * 37 + rnd(-10, 10), h = rnd(20, 44); out.push([new THREE.CircleGeometry(1, int(5, 7), 0, Math.PI), ['#7a5fa8', '#69509a', '#8a6eb6'][i % 3], [x, -56, -298 + i % 3], [0, 0, 0], [rnd(22, 40), h, 1]]); }
  return out;
}
function finish() {
  return [Y(7, 7.6, 0.5, METAL2, 0, -0.15, -8, 20), [ring(6.4, 0.12), lit('#ffd057', 1.4), [0, 0.12, -8], [H, 0, 0]], K(4, 0.15, 5, '#ff6a4d', 0, 0.12, 1.2),
    Y(2.1, 2.3, 8, '#f4f1ff', 0, 5.4, -9, 18), Y(2.14, 2.16, 1, '#ff6a4d', 0, 7.6, -9, 18), Y(2.24, 2.28, 0.8, '#1fb8b0', 0, 3.7, -9, 18), Y(0.35, 2.1, 3.8, '#ff6a4d', 0, 11.3, -9, 18), O(0.35, lit('#ffd057', 1.5), 0, 13.3, -9), Y(1.4, 1.9, 1.1, DARK, 0, 0.95, -9, 14),
    ...rep(4, i => [K(0.3, 3.4, 2.2, '#ff6a4d', Math.cos(i * H) * 2.9, 2.2, -9 + Math.sin(i * H) * 2.9, [0, -i * H + H, 0])]), Y(0.8, 0.8, 0.12, lit(GLASS, 1.3), 0, 8.9 - 3.4, -6.78, 16, [H, 0, 0]), K(1.4, 2.3, 0.2, DARK, 0, 2.6, -6.7), K(1.8, 0.2, 3.2, '#ffd057', 0, 0.9, -5.2, [0.4, 0, 0]),
    ...rep(7, i => [K(0.16, 0.16, 2.4, i % 2 ? '#4a7bea' : METAL, 5, 1 + i * 1.6, -9), K(2, 0.1, 0.1, METAL2, 5, 1.8 + i * 1.6, -8, [0, 0, i % 2 ? 0.7 : -0.7])]), ...[4, 6].flatMap(x => [-10, -8].map(z => K(0.2, 11.5, 0.2, '#4a7bea', x, 5.6, z))), K(2.6, 0.3, 0.8, '#ffd057', 3.2, 8.4, -9)];
}

export default {
  id: 'moon', name: 'Moon base', ride: 'rocket', paint, stretches, solids, deck, marks, land, finish,
  groundY: -0.4, sideY: -0.3,
  disc: { colour: '#fffbe6', r: 7, from: [-58, 48], to: [-20, 30] },
  light: { sun: ['#fff4e0', '#ffc4d0'], power: [2.3, 1.9], glow: ['#e6e0ff', '#dcc4ff'], under: '#8c78c8' },
  tune: { scale: [0, 2, 4, 6, 9], beat: 0.168, low: 4, voices: ['sine', 'square', 'sine'] },
  hat: '#f4f1ff',
  look: {
    top: ['#f4f1ff', '#ff6a4d'], arms: '#f4f1ff', legs: '#f4f1ff', shins: '#f4f1ff', shoes: '#ff6a4d', cape: ['#1fb8b0', '#ffd057'], capeWidth: 0.66,
    wear: [O(0.5, '#f4f1ff', 0, 2.34, 0.02, [1, 1, 1], 16), O(0.42, '#ffb347', 0, 2.35, -0.14, [0.98, 0.85, 1], 14), K(0.12, 0.08, 0.8, '#ff6a4d', 0, 2.82, 0.03), Y(0.42, 0.42, 0.12, '#ff6a4d', 0, 1.95, 0, 14), ...[-0.5, 0.5].map(x => Y(0.12, 0.12, 0.1, '#1fb8b0', x, 2.32, 0, 10, [0, 0, H]))],
  },
  icon: '<path d="M46 16c-6-8-14-10-22-9L10 9v14l14 2c8 1 16-1 22-9z" fill="#4a7bea"/><path d="M46 16c-3-4-6-6-10-8v16c4-2 7-4 10-8zM16 8 6 1v8zM16 24 6 31v-8z" fill="#ff6a4d"/><circle cx="27" cy="16" r="4" fill="#fff6e6"/><path d="M9 11 1 16l8 5z" fill="#ffc94d"/>',
};
