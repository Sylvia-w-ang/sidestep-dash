// Seaside pier: planks over open water, afternoon into dusk.
import { THREE, C, TAU, H, LANE, box, cyl, ball, ring, cone, dome, canopy, rnd, int, bag, clouds } from '../shapes.js';
import { SOLID } from '../props.js';

const paint = [C.red, C.teal, C.sun, C.blue, C.pink, '#7a4f9e', '#f08a3c', '#fff6e6'];
const legs = (w, z = 1.4) => [-w, w].map(x => [cyl(0.18, 0.18, 4, 6), C.post, [x, -2.2, z]]);
const floor = (w = 4, d = 4, c = C.post) => [[box(w, 0.3, d), c, [0, -0.2, 0]], ...legs(w / 2 - 0.3)];
const rock = (r, y = -3.3, c = '#6d7f86') => [[new THREE.DodecahedronGeometry(r), c, [0, y, 0], [rnd(0, 3), rnd(0, 3), 0], [1.2, rnd(0.6, 0.9), 1]], [new THREE.DodecahedronGeometry(r * 0.6), '#83959b', [rnd(1, 2), y - 0.3, rnd(-1, 1)]]];
const stripes = (n, w, h, d, a, b) => [...Array(n).keys()].map(i => [box(w / n, h, d), i % 2 ? b : a, [(i + 0.5) * w / n - w / 2, h / 2, 0]]);

// Each builder gets the side of the pier (-1 or 1) and a colour scheme.
const stretches = [
  { name: 'Beach huts', sky: ['#3fb4c4', '#9fdcd3', '#ffe2b8'], sea: '#22a6a4', deck: ['#e9ad63', '#dd9a4e', '#f2bd78'], rail: '#fff6e6', line: '#fff6e6', build: {
    hut: (s, a, b) => { const h = rnd(2, 3), n = int(5, 9); return [...floor(), ...stripes(n, 3, h, 2.6, a, b), [cyl(0.01, 1.95, rnd(0.8, 1.5), 4), a, [0, h + 0.5, 0], [0, Math.PI / 4, 0], [1.15, 1, 1.05]], [box(0.08, 1.7, 0.9), C.ink, [-s * 1.53, 0.9, 0]]]; },
    parasol: (s, a, b) => [...floor(4, 4, C.honey2), [cyl(0.06, 0.06, 3, 6), C.white, [0, 1.4, 0]], ...canopy(rnd(1.4, 2.1), rnd(0.6, 1.1), 3, a, b), [box(0.9, 0.08, 1.2), b, [-s * 0.9, 0.5, 0.2], [0.25, 0, 0]], [box(0.9, 0.08, 1), b, [-s * 0.9, 0.95, -0.6], [1.1, 0, 0]]],
    yacht: (s, a, b) => { const h = rnd(3.5, 6); return [[box(1.7, 0.7, rnd(3.5, 5)), a, [s * 2.6, -3.1, 0]], [cyl(0.07, 0.07, h + 1, 6), C.post, [s * 2.6, -2.6 + h / 2, 0]], [cone(1.5, h, 3), b, [s * 2.6, -2 + h / 2, 0.6], [0, 0, 0], [0.08, 1, 1]]]; },
    lifeguard: (s, a, b) => [...floor(3, 3), ...[-0.8, 0.8].flatMap(x => [-0.7, 0.7].map(z => [box(0.14, 2.6, 0.14), C.white, [x, 1.3, z]])), [box(2.1, 0.15, 2), a, [0, 2.6, 0]], [box(1.5, 1.2, 1.3), b, [0, 3.2, 0]], [box(2.2, 0.16, 2.1), a, [0, 3.9, 0], [0, 0, rnd(-0.12, 0.12)]]],
  } },
  { name: 'Fishing harbour', sky: ['#4aa6cf', '#b4dfe0', '#fff0cf'], sea: '#1f8fa8', deck: ['#a98667', '#97745a', '#b8967a'], rail: '#8a5636', line: '#ffc94d', build: {
    shack: (s, a, b) => { const h = rnd(1.8, 2.6), w = rnd(2.6, 3.6); return [...floor(), [box(w, h, 2.6), a, [0, h / 2, 0]], [box(w * 0.62, 0.14, 3), b, [-w * 0.26, h + 0.42, 0], [0, 0, 0.6]], [box(w * 0.62, 0.14, 3), b, [w * 0.26, h + 0.42, 0], [0, 0, -0.6]], [cyl(0.13, 0.13, 1.1, 6), C.ink, [w * 0.25, h + 1, -0.6]], [box(0.08, 0.7, 0.7), '#dff4f7', [-s * w / 2, 1.1, 0]]]; },
    nets: (s, a, b) => { const n = int(4, 7); return [...floor(4, 3), ...[-1.6, 1.6].map(x => [box(0.14, 2.8, 0.14), C.post, [x, 1.4, 0]]), [box(3.6, 0.12, 0.12), C.post, [0, 2.7, 0]], ...[...Array(n).keys()].flatMap(i => [[box(0.05, 2.2, 0.05), a, [i * 3 / n - 1.3, 1.6, 0], [0, 0, 0.25]], [box(0.05, 2.2, 0.05), a, [i * 3 / n - 1.3, 1.6, 0], [0, 0, -0.25]], [ball(0.18, 7), b, [i * 3 / n - 1.3, 2.62, 0.1]]])]; },
    trawler: (s, a, b) => [[cyl(1.5, 1, 1.4, 8), a, [s * 2.4, -2.7, 0], [0, 0, 0], [0.8, 1, rnd(1.5, 2.1)]], [box(1.5, 1.4, 1.4), C.white, [s * 2.4, -1.4, -0.8]], [box(1.7, 0.15, 1.6), b, [s * 2.4, -0.65, -0.8]], [cyl(0.07, 0.07, rnd(3, 5), 6), C.post, [s * 2.4, -0.2, 0.9]], [box(0.09, 0.09, 2.4), C.post, [s * 2.4, 0.4, 1.4], [0.6, 0, 0]]],
    potstack: (s, a, b) => [...floor(3.4, 2.6), ...[...Array(int(5, 10)).keys()].flatMap(i => { const x = (i % 3 - 1) * 0.95, y = 0.4 + Math.floor(i / 3) * 0.78; return [[cyl(0.38, 0.38, 1.1, 9), i % 2 ? a : b, [x, y, 0], [H, 0, 0]], [ring(0.4, 0.05), C.post, [x, y, 0.5]]]; })],
  } },
  { name: 'Funfair', sky: ['#5a9fe0', '#c3d8f2', '#ffdcc2'], sea: '#2b9bc0', deck: ['#f0b7a0', '#e8a58c', '#f7cbb7'], rail: '#e8412f', line: '#ffffff', build: {
    carousel: (s, a, b) => { const n = int(4, 7); return [...floor(4.6, 4.6), [cyl(2, 2, 0.3, 18), a, [0, 0.15, 0]], [cyl(0.35, 0.35, 2.6, 10), b, [0, 1.5, 0]], ...canopy(2.3, rnd(0.9, 1.5), 3.2, a, b), ...[...Array(n).keys()].flatMap(i => { const x = Math.cos(i * TAU / n) * 1.5, z = Math.sin(i * TAU / n) * 1.5, y = rnd(0.8, 1.4); return [[cyl(0.04, 0.04, 2.5, 5), C.sun, [x, 1.5, z]], [ball(0.28, 8), paint[i], [x, y, z], [0, -i * TAU / n, 0], [0.7, 0.8, 1.5]]]; })]; },
    slide: (s, a, b) => { const h = rnd(4, 6); return [...floor(), ...[...Array(5).keys()].map(i => [cyl(1.3 - (i + 1) * 0.14, 1.3 - i * 0.14, h / 5, 12), i % 2 ? a : b, [0, (i + 0.5) * h / 5, 0]]), ...[...Array(12).keys()].map(i => [box(0.8, 0.1, 0.7), C.sun, [Math.cos(i * 0.75) * 1.45, 0.3 + i * h / 14, Math.sin(i * 0.75) * 1.45], [0, -i * 0.75, 0]]), [cone(0.85, 1, 12), a, [0, h + 0.5, 0]]]; },
    tent: (s, a, b) => { const r = rnd(1.5, 2), h = rnd(1.4, 2.2); return [...floor(4.4, 4.4), ...[...Array(10).keys()].map(i => [new THREE.CylinderGeometry(r, r, h, 2, 1, true, i * TAU / 10, TAU / 10), i % 2 ? a : b, [0, h / 2, 0]]), ...canopy(r * 1.15, rnd(1, 1.8), h + 0.6, a, b), [box(0.6, 0.35, 0.04), b, [0.3, h + 1.9, 0]], [cyl(0.03, 0.03, 1, 5), C.post, [0, h + 1.6, 0]]]; },
    balloons: (s, a, b) => [...floor(2.4, 2.4), [box(0.9, 0.9, 0.9), a, [0, 0.45, 0]], ...[...Array(int(5, 9)).keys()].flatMap(i => { const x = rnd(-1, 1), y = rnd(2.4, 4.2), z = rnd(-0.8, 0.8); return [[ball(0.42, 9), i % 3 ? (i % 2 ? a : b) : paint[i % 8], [x, y, z], [0, 0, 0], [1, 1.2, 1]], [box(0.02, y - 1, 0.02), C.white, [x * 0.55, (y + 0.7) / 2, z * 0.55], [0, 0, -x * 0.3]]]; })],
  } },
  { name: 'Pier gardens', sky: ['#6f9ed6', '#efc9c0', '#ffc78f'], sea: '#2f9c9a', deck: ['#d9c6a0', '#cbb58b', '#e6d6b5'], rail: '#3d8f4d', line: '#e8412f', build: {
    palm: (s, a, b) => { const h = rnd(3, 5), n = int(6, 9); return [...floor(2.6, 2.6), [cyl(0.85, 0.65, 0.8, 10), a, [0, 0.4, 0]], [cyl(0.14, 0.24, h, 7), C.post, [0, h / 2 + 0.5, 0]], ...[...Array(n).keys()].map(i => [cone(0.28, 2, 4), i % 2 ? '#3d8f4d' : '#5aab58', [Math.cos(i * TAU / n) * 0.85, h + 0.45, Math.sin(i * TAU / n) * 0.85], [Math.sin(i * TAU / n) * 1.8, 0, -Math.cos(i * TAU / n) * 1.8]]), [ball(0.2, 6), b, [0.2, h + 0.3, 0.2]]]; },
    glasshouse: (s, a, b) => { const w = rnd(2.6, 3.6), h = rnd(1.8, 2.4); return [...floor(), [box(w, h, 2.8), '#bfe9e4', [0, h / 2, 0]], [cyl(w * 0.5, w * 0.5, 2.8, 14, 1), '#d4f3ee', [0, h, 0], [H, 0, 0], [1, 1, 0.7]], ...[-0.5, -0.17, 0.17, 0.5].map(k => [box(0.09, h, 2.9), a, [k * w, h / 2, 0]]), [box(w + 0.1, 0.12, 2.9), b, [0, h, 0]]]; },
    topiary: (s, a, b) => [...floor(3.6, 2.4), ...[-1, 0, 1].flatMap(x => { const n = int(1, 3); return [[box(0.7, 0.6, 0.7), x ? a : b, [x * 1.15, 0.3, 0]], [cyl(0.07, 0.07, 0.6, 5), C.post, [x * 1.15, 0.8, 0]], ...[...Array(n).keys()].map(i => [ball(0.5 - i * 0.12, 9), i % 2 ? '#5aab58' : '#3d8f4d', [x * 1.15, 1.3 + i * 0.7, 0]])]; })],
    bandstand: (s, a, b) => { const n = int(5, 8), h = rnd(2.2, 3); return [...floor(4.4, 4.4), [cyl(1.9, 2, 0.4, n), a, [0, 0.2, 0]], ...[...Array(n).keys()].map(i => [cyl(0.08, 0.08, h, 6), C.white, [Math.cos(i * TAU / n) * 1.7, h / 2 + 0.3, Math.sin(i * TAU / n) * 1.7]]), [dome(2.1), b, [0, h + 0.3, 0], [0, 0, 0], [1, 0.6, 1]], [ball(0.2, 7), a, [0, h + 1.6, 0]]]; },
  } },
  { name: 'Lighthouse rocks', sky: ['#6b7fc0', '#eba9a4', '#ff9c70'], sea: '#2b7d92', deck: ['#8f9aa0', '#7f8b92', '#a1abb0'], rail: '#fff6e6', line: '#ff9d8a', build: {
    lighthouse: (s, a, b) => { const n = int(4, 6), h = rnd(0.9, 1.3); return [...rock(2.4), ...[...Array(n).keys()].map(i => [cyl(1.05 - (i + 1) * 0.09, 1.05 - i * 0.09, h, 12), i % 2 ? a : b, [0, -2.2 + (i + 0.5) * h, 0]]), [cyl(0.85, 0.85, 0.12, 12), C.ink, [0, -2.2 + n * h, 0]], [cyl(0.4, 0.4, 0.7, 10), '#ffe9a8', [0, -1.8 + n * h, 0]], [cone(0.6, 0.6, 12), a, [0, -1.15 + n * h, 0]]]; },
    stack: (s, a, b) => { const n = int(2, 4); return [...rock(rnd(1.8, 2.8)), ...[...Array(n).keys()].map(i => [new THREE.DodecahedronGeometry(1.5 - i * 0.28), ['#6d7f86', '#83959b', '#5f7078'][i % 3], [rnd(-0.4, 0.4), -1.8 + i * 1.5, 0], [rnd(0, 3), i, 0]]), [ball(0.24, 7), C.ink, [0, -1.8 + n * 1.5 - 0.1, 0], [0, 0, 0], [0.8, 1.5, 0.8]], [cone(0.07, 0.35, 5), b, [-s * 0.2, -1.4 + n * 1.5, 0], [0, 0, s * H]]]; },
    beacon: (s, a, b) => { const h = rnd(2.5, 4); return [[cyl(1.2, 1.3, 0.8, 12), a, [0, -3.2, 0]], ...[0, 1, 2, 3].map(i => [cyl(0.06, 0.06, h, 5), b, [Math.cos(i * H) * 0.5, -2.8 + h / 2, Math.sin(i * H) * 0.5], [Math.sin(i * H) * -0.13, 0, Math.cos(i * H) * 0.13]]), [ball(0.4, 9), '#ffe9a8', [0, -2.6 + h, 0]], [box(0.8, 0.8, 0.08), a, [0, -3 + h * 0.6, 0.4], [0, 0, Math.PI / 4]]]; },
    cottage: (s, a, b) => { const w = rnd(2.6, 3.4); return [...rock(2.5, -2.6), ...floor(4, 3.4, '#5f7078'), [box(w, 1.7, 2.3), C.white, [0, 0.85, 0]], [cyl(0.01, w * 0.72, rnd(1, 1.7), 4), a, [0, 2.3, 0], [0, Math.PI / 4, 0], [1, 1, 0.8]], [box(0.4, 1.1, 0.4), b, [w * 0.25, 2.6, 0]], [box(0.08, 1.2, 0.7), b, [-s * w / 2, 0.6, 0.4]], [box(0.08, 0.5, 0.5), '#ffe9a8', [-s * w / 2, 1, -0.5]]]; },
  } },
  { name: 'Ferry dock', sky: ['#4b4a8c', '#b56f98', '#ff9a76'], sea: '#2c5f86', deck: ['#7d6f8e', '#6e617f', '#8d7f9d'], rail: '#ffc94d', line: '#ffe9a8', build: {
    kiosk: (s, a, b) => { const h = rnd(2, 2.7); return [...floor(3.6, 3.6), [cyl(1.3, 1.3, h, 6), a, [0, h / 2, 0]], [cone(1.8, rnd(0.8, 1.4), 6), b, [0, h + 0.5, 0]], [box(0.2, 0.9, 1.1), '#ffe9a8', [-s * 1.15, 1.4, 0]], [box(0.6, 0.1, 1.4), C.white, [-s * 1.35, 0.9, 0]]]; },
    clock: (s, a, b) => { const h = rnd(4, 5.6); return [...floor(2.8, 2.8), [box(1.1, h, 1.1), a, [0, h / 2, 0]], [box(1.5, 1.4, 1.5), b, [0, h + 0.6, 0]], [cyl(0.55, 0.55, 0.1, 16), '#fff6e6', [0, h + 0.6, 0.78], [H, 0, 0]], [box(0.07, 0.4, 0.05), C.ink, [0, h + 0.75, 0.86], [0, 0, rnd(-0.5, 0.5)]], [box(0.35, 0.07, 0.05), C.ink, [0.12, h + 0.6, 0.86], [0, 0, rnd(-1, 1)]], [cone(1.1, 1.1, 4), a, [0, h + 1.8, 0], [0, Math.PI / 4, 0]]]; },
    cargo: (s, a, b) => [...floor(4.4, 3.4), ...[...Array(int(2, 4)).keys()].flatMap(i => { const x = (i % 2 - 0.5) * 0.4, c = i % 2 ? b : a, y = 0.7 + i * 1.32; return [[box(3.4, 1.25, 1.8), c, [x, y, 0]], ...[-1.2, -0.4, 0.4, 1.2].map(k => [box(0.1, 1.1, 1.9), C.ink, [x + k, y, 0]])]; })],
    crane: (s, a, b) => { const h = rnd(4.5, 6.5); return [...floor(3, 3), [box(0.5, h, 0.5), a, [0, h / 2, 0]], [box(rnd(4, 5.5), 0.35, 0.4), a, [s * 0.6, h, 0]], [box(0.9, 0.9, 0.9), b, [0, h - 0.8, 0.1]], [box(0.05, 2, 0.05), C.ink, [s * 2.3, h - 1, 0]], [box(0.8, 0.6, 0.8), C.honey2, [s * 2.3, h - 2.2, 0]]]; },
  } },
];

function deck(st, len) {
  const parts = [], n = Math.round(len), tone = bag([...st.deck, ...st.deck]);
  for (let i = 0; i < n; i++) parts.push([box(8.2 + rnd(-0.12, 0.12), 0.22, 0.94), new THREE.Color(tone()).multiplyScalar(rnd(0.93, 1.04)), [rnd(-0.05, 0.05), -0.11, i - len / 2 + 0.5]]);
  for (const x of [-LANE / 2, LANE / 2]) for (let i = 0; i < n / 3; i++) parts.push([box(0.12, 0.02, 1.5), st.line, [x, 0.01, i * 3 - len / 2 + 1.5]]);
  for (const s of [-1, 1]) {
    parts.push([box(0.14, 0.12, len), st.rail, [s * 4, 1.05, 0]], [box(0.1, 0.08, len), st.rail, [s * 4, 0.6, 0]]);
    for (let z = 3 - len / 2; z < len / 2; z += 6) parts.push([box(0.2, 1.2, 0.2), st.rail, [s * 4, 0.55, z]], [cyl(0.24, 0.24, 4, 8), C.post, [s * 3.8, -2.1, z]]);
  }
  return parts;
}
function marks() {
  const p = [];
  for (let k = 0; k < 34; k++) p.push([box(rnd(1.5, 5), 0.02, 0.22), k % 3 ? '#7fd3cb' : '#eafff6', [(Math.random() < 0.5 ? -1 : 1) * (7 + Math.random() ** 1.6 * 65), -3.55, rnd(-18, 18)]]);
  return p;
}
function land() {
  const land = clouds(16, '#fffaf0');
  land.push([ring(15, 0.6), C.red, [88, 8, -290]], [ring(3, 0.8), C.red, [88, 8, -290]], [box(1.2, 32, 1), C.sea, [81, -8, -291], [0, 0, -0.42]], [box(1.2, 32, 1), C.sea, [95, -8, -291], [0, 0, 0.42]]);
  for (let i = 0; i < 6; i++) land.push([box(0.4, 30, 0.4), C.white, [88, 8, -290], [0, 0, i * Math.PI / 6]]);
  for (let i = 0; i < 12; i++) land.push([new THREE.CircleGeometry(2, 16), i % 2 ? C.sun : C.teal, [88 + Math.cos(i * 0.5236) * 15, 8 + Math.sin(i * 0.5236) * 15, -289]]);
  // Hills stand on the sea's horizon line; the first one carries the big wheel.
  for (const [x, w, h] of [[88, 52, 35], [190, 40, 22], [232, 26, 34], [318, 60, 18], [372, 30, 28], [440, 44, 40]]) {
    land.push([new THREE.CircleGeometry(1, 9, 0, Math.PI), '#5f8f94', [x, -56, -295], [0, 0, 0], [w, h, 1]], [new THREE.CircleGeometry(1, 7, 0, Math.PI), '#54828a', [x + w * 0.35, -56, -294], [0, 0, 0], [w * 0.5, h * 0.6, 1]]);
  }
  return land;
}

function finish() {
  const p = [[cyl(8, 6.4, 3.6, 10), C.red, [0, -1.9, -8], [0, 0, 0], [1, 1, 1.5]], [cyl(8.2, 8.1, 0.4, 10), C.white, [0, 0, -8], [0, 0, 0], [1, 1, 1.5]], [box(10, 2.6, 11), C.white, [0, 1.5, -10]], [box(8.4, 2.2, 8), C.white, [0, 3.9, -10.5]], [box(10.4, 0.25, 11.4), C.teal, [0, 2.85, -10]], [box(8.8, 0.25, 8.4), C.teal, [0, 5.05, -10.5]], [box(3.4, 1.4, 2.4), C.sun, [0, 5.8, -8.2]],
    [cyl(0.9, 1.05, 3, 12), C.red, [-2, 6.6, -12]], [cyl(0.92, 0.92, 0.6, 12), C.ink, [-2, 8.1, -12]], [cyl(0.9, 1.05, 3, 12), C.red, [2, 6.6, -12]], [cyl(0.92, 0.92, 0.6, 12), C.ink, [2, 8.1, -12]], [box(2.4, 2, 0.1), C.ink, [0, 1.2, -4.45]], [box(4, 0.15, 5), C.sun, [0, 0.1, 1.2]]];
  for (let i = 0; i < 8; i++) if (Math.abs(i - 3.5) > 1.2) p.push([box(0.7, 0.8, 0.1), '#ffe9a8', [(i - 3.5) * 1.2, 1.7, -4.46]]);
  for (let i = 0; i < 6; i++) p.push([box(0.8, 0.8, 0.1), '#ffe9a8', [(i - 2.5) * 1.3, 4.1, -6.46]]);
  return p;
}


export default {
  id: 'pier', name: 'Seaside pier', ride: 'ferry', paint, stretches, solids: SOLID, deck, marks, land, finish,
  groundY: -3.6, sideY: 0,
  disc: { colour: '#fff0bd', r: 17, from: [-34, 34], to: [-8, -6] },
  light: { sun: ['#ffe0ac', '#ff9d78'], power: [2.6, 1.8], glow: ['#fff4dc', '#d9b8e8'], under: '#7fb7a8' },
  tune: { scale: [0, 2, 4, 7, 9], beat: 0.165, low: 0, voices: ['triangle', 'square', 'sine'] },
  hat: C.red,
  look: {
    top: [C.sea, C.white], arms: C.skin, legs: C.sea, shins: C.skin, shoes: C.red, cape: [C.pink, C.white], capeWidth: 1,
    wear: [[new THREE.SphereGeometry(0.36, 14, 8, 0, TAU, 0, Math.PI * 0.55), C.red, [0, 2.34, 0]], [box(0.09, 0.09, 0.62), C.white, [0, 2.69, 0]],
      [cyl(0.365, 0.365, 0.07, 16), C.ink, [0, 2.31, 0]], [ball(0.12, 8), C.teal, [-0.14, 2.31, -0.31]], [ball(0.12, 8), C.teal, [0.14, 2.31, -0.31]], [ring(0.5, 0.17), C.sun, [0, 1.2, 0], [H, 0, 0]],
      ...[0, 1, 2, 3, 4, 5].map(i => [ball(0.1, 6), C.white, [Math.cos(i * 1.047) * 0.6, 1.29, Math.sin(i * 1.047) * 0.6], [0, 0, 0], [1, 0.4, 1]])],
  },
  icon: '<path d="M2 19h44l-6 11H9z" fill="#e8412f"/><path d="M9 11h28v8H9z" fill="#0d7377"/><path d="M14 14h4v3h-4zM21 14h4v3h-4zM28 14h4v3h-4z" fill="#ffc94d"/><path d="M20 2h6v9h-6z" fill="#12343b"/>',
};
