// Things every map shares: obstacles and their toppings, pearls and bonuses, gateways and the runner.
import { THREE, C, TAU, H, box, cyl, ball, ring, cone, dome, canopy, wheels, bake, bag, shuffle, int, rnd, pairsOf } from './shapes.js';

/* ---------- obstacles: [parts, height of the top] from a colour scheme; about 1.9 wide ---------- */
const slatted = (x, y, z, s, a, b) => {
  const out = [[box(s, s, s), a, [x, y + s / 2, z]]];
  for (const k of [0.08, 0.5, 0.92]) out.push([box(s * 1.05, s * 0.13, s * 1.05), b, [x, y + s * k, z]]);
  out.push([box(s * 0.12, s, 0.05), b, [x, y + s / 2, z + s / 2 + 0.02], [0, 0, 0.75]]);
  return out;
};
export const SOLID = {
  crates: (a, b) => [[...slatted(-0.42, 0, 0, 0.98, a, C.post), ...slatted(0.55, 0, 0.1, 0.84, b, C.post), ...slatted(0, 0.98, 0, 0.86, C.honey2, C.post)], 1.86],
  crab: (a, b) => {
    const p = [[ball(0.72, 12), a, [0, 0.72, 0], [0, 0, 0], [1.15, 0.62, 0.85]], [ball(0.45, 10), b, [0, 0.92, 0.05], [0, 0, 0], [1.3, 0.6, 0.9]]];
    for (const s of [-1, 1]) {
      p.push([cyl(0.05, 0.05, 0.5, 6), a, [s * 0.34, 1.3, 0.3]], [ball(0.16, 8), '#fff', [s * 0.34, 1.6, 0.3]], [ball(0.08, 6), C.ink, [s * 0.34, 1.62, 0.43]],
        [cyl(0.1, 0.12, 0.6, 6), a, [s * 0.82, 1, 0.3], [0, 0, -s * 0.8]], [ball(0.34, 8), b, [s * 0.92, 1.42, 0.35], [0, 0, s * 0.3], [0.8, 1.15, 0.6]], [box(0.13, 0.42, 0.5), C.ink, [s * 0.9, 1.68, 0.35], [0, 0, s * 0.35]]);
      for (const z of [-0.4, 0, 0.4]) p.push([cyl(0.07, 0.04, 0.8, 5), a, [s * 0.85, 0.36, z], [0, 0, s * 0.75]]);
    }
    return [p, 1.12];
  },
  cart: (a, b) => [[[box(1.75, 0.85, 1.1), a, [0, 0.85, 0]], [box(1.8, 0.16, 1.15), b, [0, 1.3, 0]], [cyl(0.04, 0.04, 1.5, 6), C.post, [0, 2, 0]], ...canopy(1.15, 0.5, 2.8, a, b), ...wheels(0.92, 0.36, b), [cone(0.2, 0.55, 8), C.honey2, [0, 0.78, 0.58], [Math.PI, 0, 0]], [ball(0.23, 8), b, [0, 1.1, 0.58]]], 3.03],
  sign: (a, b) => [[[box(1.9, 0.5, 0.12), a, [0, 1.35, 0]], [box(1.9, 0.34, 0.12), b, [0, 0.7, 0]], ...[-0.7, -0.23, 0.24, 0.7].map(x => [box(0.2, 0.47, 0.14), C.ink, [x, 1.35, 0], [0, 0, -0.6]]),
    ...[-0.8, 0.8].flatMap(x => [[box(0.12, 1.75, 0.12), C.post, [x, 0.87, 0.16], [0.18, 0, 0]], [box(0.12, 1.75, 0.12), C.post, [x, 0.87, -0.16], [-0.18, 0, 0]]])], 1.6],
  castle: (a, b) => [[[box(1.7, 0.7, 1.1), C.honey3, [0, 0.35, 0]], [box(0.5, 0.45, 0.05), C.post, [0, 0.25, 0.56]], ...[[-0.65, 0.35], [0.65, 0.35], [-0.65, -0.35], [0.65, -0.35]].flatMap(([x, z]) => [[cyl(0.24, 0.32, 1.25, 10), C.honey, [x, 0.62, z]], [cone(0.3, 0.45), a, [x, 1.45, z]]]), [cyl(0.3, 0.38, 1.5, 10), C.honey, [0, 0.95, 0]], [cyl(0.36, 0.36, 0.14, 10), b, [0, 1.72, 0]]], 1.79],
  rowboat: (a, b) => [[[cyl(0.85, 0.5, 0.75, 8), a, [0, 0.45, 0], [0, 0, 0], [1.12, 1, 0.75]], [cyl(0.9, 0.86, 0.14, 8), b, [0, 0.86, 0], [0, 0, 0], [1.12, 1, 0.75]], [box(1.5, 0.08, 0.3), C.honey, [0, 0.95, 0]], ...[-1, 1].map(s => [box(0.09, 2, 0.09), C.post, [s * 0.55, 1.2, 0.35], [0, 0, s * 0.5]])], 0.99],
  boards: (a, b) => [[...[-0.62, 0, 0.62].flatMap((x, i) => [[ball(0.5, 12), [a, b, C.white][i], [x, 1.2, 0], [0, 0, 0], [0.56, 2.4, 0.18]], [box(0.05, 2.1, 0.03), [b, a, a][i], [x, 1.2, 0.09]]]), [box(1.9, 0.16, 0.5), C.post, [0, 0.5, 0]], [box(1.9, 0.14, 0.7), C.post, [0, 0.07, 0]]], 2.38],
  anchor: (a, b) => [[[ring(0.75, 0.13, Math.PI), a, [0, 0.95, 0], [0, 0, Math.PI]], [box(0.2, 1.7, 0.2), a, [0, 1, 0]], [box(1.1, 0.17, 0.2), b, [0, 1.6, 0]], [ring(0.2, 0.07), a, [0, 2, 0]], ...[-1, 1].map(s => [cone(0.24, 0.5, 4), a, [s * 0.76, 1.1, 0]]), [box(1.4, 0.2, 0.9), C.post, [0, 0.1, 0]]], 2.25],
  cases: (a, b) => [[...[[0, 0.35, 1.6, 0.65, a], [0.1, 0.92, 1.35, 0.45, b], [-0.1, 1.36, 1, 0.42, C.honey2]].flatMap(([x, y, w, h, c]) => [[box(w, h, 0.7), c, [x, y, 0]], [box(0.1, h * 1.03, 0.73), C.post, [x - w * 0.3, y, 0]], [box(0.1, h * 1.03, 0.73), C.post, [x + w * 0.3, y, 0]], [box(0.3, 0.08, 0.1), C.ink, [x, y, 0.39]]])], 1.57],
  octopus: (a, b) => [[[ball(0.62, 12), a, [0, 1.2, 0], [0, 0, 0], [1, 1.15, 0.95]], ...[-1, 1].flatMap(s => [[ball(0.17, 8), '#fff', [s * 0.24, 1.3, 0.54]], [ball(0.09, 6), C.ink, [s * 0.24, 1.3, 0.69]]]),
    ...[...Array(8).keys()].flatMap(i => { const t = i * TAU / 8 + 0.2, x = Math.cos(t), z = Math.sin(t) * 0.7; return [[cyl(0.13, 0.19, 0.8, 7), a, [x * 0.5, 0.45, z * 0.5], [z * 0.7, 0, -x * 0.7]], [ball(0.17, 7), b, [x * 0.82, 0.17, z * 0.82]]]; })], 1.9],
  drum: (a, b) => [[[cyl(0.85, 0.85, 1.15, 16), a, [0, 0.7, 0], [0, 0, 0], [1, 1, 0.8]], [cyl(0.9, 0.9, 0.14, 16), b, [0, 0.16, 0], [0, 0, 0], [1, 1, 0.8]], [cyl(0.9, 0.9, 0.14, 16), b, [0, 1.25, 0], [0, 0, 0], [1, 1, 0.8]], [cyl(0.8, 0.8, 0.05, 16), C.white, [0, 1.34, 0], [0, 0, 0], [1, 1, 0.8]], ...[...Array(8).keys()].map(i => [box(0.05, 1.05, 0.05), C.white, [Math.cos(i * 0.785) * 0.87, 0.7, Math.sin(i * 0.785) * 0.7], [0, 0, i % 2 ? 0.25 : -0.25]])], 1.37],
  bucket: (a, b) => [[[cyl(0.75, 0.55, 1.15, 14), a, [0, 0.6, 0]], [cyl(0.82, 0.82, 0.13, 14), b, [0, 1.15, 0]], [dome(0.7), C.honey3, [0, 1.15, 0], [0, 0, 0], [1, 0.55, 1]], [ring(0.75, 0.05, Math.PI), b, [0, 1.1, 0]], [cyl(0.06, 0.06, 1.5, 6), C.white, [0.72, 1.1, 0.3], [0, 0, -0.35]], [box(0.35, 0.5, 0.08), b, [0.93, 0.4, 0.3], [0, 0, -0.35]]], 1.85],
  fishbox: (a, b) => [[[box(1.8, 0.75, 1), a, [0, 0.38, 0]], [box(1.6, 0.1, 0.85), '#dff4f7', [0, 0.77, 0]], ...[-0.55, 0, 0.55].flatMap((x, i) => [[ball(0.3, 10), i % 2 ? b : '#8fb6c4', [x, 1, 0], [0.3, 0, 0], [0.6, 0.7, 1.7]], [cone(0.26, 0.35, 4), i % 2 ? b : '#8fb6c4', [x, 1.2, -0.58], [H, 0, 0], [1, 1, 0.4]], [ball(0.05, 5), C.ink, [x + 0.13, 1.02, 0.35]]])], 1.18],
  chair: (a, b) => [[...[0, 1, 2, 3, 4].map(i => [box(1.4, 0.08, 0.3), i % 2 ? a : b, [0, 0.6 + i * 0.29, 0.4 - i * 0.22], [0.9, 0, 0]]), ...[-1, 1].flatMap(s => [[box(0.1, 2.1, 0.1), C.post, [s * 0.78, 1, -0.1], [-0.65, 0, 0]], [box(0.1, 1.5, 0.1), C.post, [s * 0.78, 0.6, 0], [0.75, 0, 0]]])], 1.86],
  popcorn: (a, b) => [[[box(1.35, 0.8, 0.95), a, [0, 0.7, 0]], ...[-0.5, 0, 0.5].map(x => [box(0.18, 0.82, 0.97), b, [x, 0.7, 0]]), ...wheels(0.72, 0.3, b), [box(1.15, 0.8, 0.8), '#fdf0c0', [0, 1.5, 0]], ...[...Array(9).keys()].map(i => [ball(0.13, 5), C.sun, [(i % 3 - 1) * 0.32, 1.45 + Math.floor(i / 3) * 0.17, 0.42]]), [box(1.4, 0.15, 1), a, [0, 1.96, 0]]], 2.04],
  bell: (a, b) => [[[cyl(0.35, 0.8, 1.05, 14), a, [0, 1.1, 0]], [dome(0.36), a, [0, 1.6, 0]], [cyl(0.84, 0.84, 0.12, 14), b, [0, 0.58, 0]], [ball(0.17, 8), C.ink, [0, 0.45, 0]], ...[-1, 1].map(s => [box(0.15, 2.2, 0.2), C.post, [s * 0.92, 1.1, 0]]), [box(2, 0.17, 0.24), C.post, [0, 2.22, 0]]], 2.3],
  buoy: (a, b) => [[[cyl(0.75, 0.85, 0.5, 14), a, [0, 0.3, 0]], [cone(0.62, 1.5, 12), b, [0, 1.25, 0]], [cyl(0.42, 0.5, 0.25, 12), C.white, [0, 1.05, 0]], [cyl(0.17, 0.17, 0.3, 8), a, [0, 1.95, 0]]], 2.1],
  pots: (a, b) => [[...[[-0.48, 0.4], [0.48, 0.4], [0, 1.15]].flatMap(([x, y], i) => [[cyl(0.4, 0.4, 0.9, 10), i % 2 ? a : b, [x, y, 0], [H, 0, 0]], ...[-0.4, 0, 0.4].map(z => [ring(0.41, 0.05), C.post, [x, y, z]])])], 1.58],
  telescope: (a, b) => [[...[0, 1, 2].map(i => [cyl(0.05, 0.07, 1.5, 6), C.post, [Math.cos(i * 2.09) * 0.38, 0.7, Math.sin(i * 2.09) * 0.38], [Math.sin(i * 2.09) * -0.5, 0, Math.cos(i * 2.09) * 0.5]]), [cyl(0.25, 0.32, 1.7, 12), a, [0, 1.65, 0], [0, 0, 1.2]], [cyl(0.36, 0.36, 0.25, 12), b, [-0.75, 1.95, 0], [0, 0, 1.2]], [cyl(0.29, 0.29, 0.2, 12), b, [0.7, 1.4, 0], [0, 0, 1.2]]], 1.95],
  piano: (a, b) => [[[box(1.8, 1.3, 0.65), a, [0, 0.75, -0.1]], [box(1.8, 0.14, 0.5), b, [0, 0.8, 0.4]], [box(1.6, 0.06, 0.32), '#fff', [0, 0.9, 0.42]], ...[...Array(8).keys()].map(i => [box(0.07, 0.06, 0.2), C.ink, [i * 0.2 - 0.7, 0.95, 0.36]]), [box(1.9, 0.1, 0.8), b, [0, 1.44, -0.1]], ...[-0.8, 0.8].map(x => [box(0.12, 0.75, 0.12), b, [x, 0.38, 0.55]])], 1.49],
  // These two roll, so they carry nothing on top.
  barrel: (a, b) => [[[cyl(0.7, 0.7, 1.7, 14), a, [0, 0, 0], [0, 0, H]], ...[-0.75, -0.25, 0.25, 0.75].map(x => [cyl(0.76, 0.76, 0.14, 14), b, [x, 0, 0], [0, 0, H]]), ...[-0.87, 0.87].map(x => [box(0.06, 1.1, 0.24), b, [x, 0, 0]])], 0, 0.76],
  beachball: (a, b) => [[...[...Array(6).keys()].map(i => [new THREE.SphereGeometry(0.95, 4, 10, i * TAU / 6, TAU / 6), [a, C.white, b][i % 3], [0, 0, 0], [0, 0, H]])], 0, 0.95],
};
const TOPPER = [
  null,
  c => [[ball(0.22, 8), '#fff', [0, 0.24, 0], [0, 0, 0], [0.8, 0.8, 1.35]], [ball(0.14, 8), '#fff', [0, 0.48, 0.24]], [cone(0.05, 0.2, 6), '#f08a3c', [0, 0.46, 0.44], [H, 0, 0]], [box(0.5, 0.06, 0.34), '#9fb0b5', [0, 0.32, -0.05]]], // gull
  c => [[cyl(0.03, 0.03, 0.9, 5), C.post, [0, 0.45, 0]], [box(0.55, 0.32, 0.03), c, [0.29, 0.72, 0]]], // flag
  c => [[ball(0.24, 8), '#f2b134', [0, 0.26, 0], [0, 0, 0], [0.85, 1.15, 0.85]], [cone(0.17, 0.42, 6), '#3d8f4d', [0, 0.7, 0]]], // pineapple
  c => [[cyl(0.44, 0.44, 0.05, 14), C.honey3, [0, 0.03, 0]], [dome(0.26), C.honey3, [0, 0.05, 0]], [cyl(0.27, 0.27, 0.07, 14), c, [0, 0.1, 0]]], // sunhat
  c => [[cyl(0.17, 0.2, 0.09, 8), C.ink, [0, 0.05, 0]], [cyl(0.14, 0.14, 0.34, 8), '#ffe9a8', [0, 0.26, 0]], [cone(0.2, 0.17, 8), C.ink, [0, 0.52, 0]]], // lantern
  c => [[cone(0.24, 0.62, 10), '#f08a3c', [0, 0.35, 0]], [cyl(0.15, 0.18, 0.12, 10), '#fff', [0, 0.35, 0]], [box(0.5, 0.06, 0.5), '#f08a3c', [0, 0.03, 0]]], // cone
  c => [[ball(0.25, 9), c, [0, 0.22, 0], [0, 0, 0], [1, 0.8, 1]], [cyl(0.04, 0.05, 0.3, 6), c, [0.3, 0.28, 0], [0, 0, -0.8]], [ring(0.13, 0.03), c, [-0.27, 0.24, 0]], [ball(0.05, 5), C.ink, [0, 0.46, 0]]], // teapot
  c => [[ring(0.27, 0.11), c, [0, 0.12, 0], [H, 0, 0]], [ring(0.24, 0.1), C.white, [0, 0.28, 0], [H, 0, 0]]], // quoits
  c => [[cyl(0.17, 0.13, 0.26, 8), '#c96a3f', [0, 0.13, 0]], [ball(0.17, 8), '#3d8f4d', [0, 0.45, 0], [0, 0, 0], [0.8, 1.35, 0.8]], [ball(0.07, 6), c, [0, 0.7, 0]]], // cactus
  c => [[ball(0.3, 10), '#3d8f4d', [0, 0.24, 0], [0, 0, 0], [1.3, 0.85, 0.9]], [box(0.07, 0.45, 0.5), '#8fd06a', [0, 0.25, 0]]], // melon
  c => [[box(0.75, 0.38, 0.28), c, [0, 0.2, 0]], [cyl(0.13, 0.13, 0.04, 12), C.ink, [-0.2, 0.19, 0.15], [H, 0, 0]], [cyl(0.13, 0.13, 0.04, 12), C.ink, [0.2, 0.19, 0.15], [H, 0, 0]], [cyl(0.02, 0.02, 0.6, 4), C.white, [0.3, 0.6, 0], [0, 0, -0.4]]], // radio
];
// Hands out obstacles so that no kind-and-topper pairing or kind-and-colour pairing comes back in a run.
export function obstacleMaker(map) {
  const SOLID = map.solids, kind = bag(Object.keys(SOLID)), pairs = pairsOf(map.paint), paint = {}, top = {};
  let recent = [];
  return () => {
    let k = kind();
    for (let i = 0; recent.includes(k) && i < 30; i++) k = kind();
    recent = [k, ...recent].slice(0, 5);
    const [a, b] = (paint[k] ??= bag(pairs))(), [parts, y, axle, dx = 0] = SOLID[k](a, b);
    const n = axle || !y ? 0 : (top[k] ??= bag(TOPPER.keys()))();
    const all = TOPPER[n] ? [...parts, ...TOPPER[n](b).map(([g, c, p, ...r]) => [g, c, [p[0] + dx, p[1] + y, p[2]], ...r])] : parts;
    const mesh = bake(all);
    let o = mesh;
    if (axle) { o = new THREE.Group(); mesh.position.y = axle; o.add(mesh); o.spin = mesh; }
    o.kind = k; o.look = [k, a, b, n].join(' '); o.fresh = true;
    return o;
  };
}

const RIM = [C.sun, C.pink, C.red, '#7a4f9e', C.teal, C.blue];
export const PICKUP = {
  float: () => bake([...Array(8).keys()].map(i => [ring(0.5, 0.2, Math.PI / 4), i % 2 ? C.white : C.red, [0, 0, 0], [0, 0, i * Math.PI / 4]])),
  magnet: () => bake([[ring(0.42, 0.16, Math.PI), C.red, [0, 0, 0], [0, 0, Math.PI]], ...[-0.42, 0.42].flatMap(x => [[cyl(0.16, 0.16, 0.35), C.red, [x, 0.17, 0]], [cyl(0.16, 0.16, 0.22), C.white, [x, 0.45, 0]]])]),
  kite: () => bake([[cone(0.55, 0.7, 4), C.teal, [0, 0.35, 0], [0, 0, 0], [1, 1, 0.15]], [cone(0.55, 1, 4), C.sun, [0, -0.5, 0], [Math.PI, 0, 0], [1, 1, 0.15]], ...[0, 1, 2].map(i => [box(0.26, 0.1, 0.05), C.red, [i % 2 ? 0.1 : -0.1, -1.1 - i * 0.18, 0]])]),
  bubble: () => bake([[ball(0.55, 14), '#bff3f7'], [ball(0.14, 8), '#ffffff', [-0.25, 0.28, 0.4]], [ring(0.62, 0.05), C.white]]),
  star: () => bake([...[0, 1, 2, 3, 4].map(i => [cone(0.22, 0.62, 6), '#f08a3c', [Math.sin(i * TAU / 5) * -0.35, Math.cos(i * TAU / 5) * 0.35, 0], [0, 0, i * TAU / 5], [1, 1, 0.6]]), [ball(0.27, 9), C.sun, [0, 0, 0], [0, 0, 0], [1, 1, 0.7]]]),
};
RIM.forEach((c, i) => { PICKUP['pearl' + i] = () => bake([[ball(0.25, 10), '#fffdf4'], i % 2 ? [ring(0.33, 0.055), c] : [cyl(0.36, 0.36, 0.07, 5 + i), c, [0, 0, -0.1], [H, 0, 0]]]); });

// One gateway where each stretch begins, no two built alike.
export function makeGate(map, i) {
  const st = map.stretches[i], a = map.paint[i], b = map.paint[(i + 2) % 6], p = [-4.3, 4.3].map(x => [box(0.4, 5, 0.4), a, [x, 2.5, 0]]);
  if (i % 3 === 1) p.push([ring(4.3, 0.2, Math.PI), b, [0, 4.6, 0], [0, 0, 0], [1, 0.45, 1]]);
  else p.push([box(9.2, 0.7, 0.35), b, [0, 5.1, 0]]);
  for (let k = 0; k < 9; k++) p.push([[cone(0.28, 0.6, 3), ball(0.22, 7), cone(0.3, 0.55, 8), ball(0.3, 8), box(0.4, 0.4, 0.2), ball(0.26, 8)][i], k % 2 ? a : st.rail, [k - 4, i % 3 === 1 ? 4.4 + Math.sin((k + 0.5) / 9 * Math.PI) * 1.6 : 4.5, 0.1], [i === 0 || i === 2 ? Math.PI : 0, 0, i === 4 ? 0.78 : 0]]);
  return bake(p);
}

/* ---------- runner: the same athlete in an outfit for each map ---------- */
export function makeRunner(look) {
  const g = new THREE.Group(), body = new THREE.Group();
  g.add(body);
  const torso = [[ball(0.17, 8), C.skin, [0, 1.98, 0]], [ball(0.33, 14), C.skin, [0, 2.3, 0]]];
  for (let i = 0; i < 5; i++) torso.push([cyl(0.33 - i * 0.004, 0.32, 0.17, 12), look.top[i % 2], [0, 1.12 + i * 0.17, 0], [0, 0, 0], [1, 1, 0.72]]);
  body.add(bake([...torso, ...look.wear]));

  const limb = (x, y, parts) => { const p = new THREE.Group(); p.position.set(x, y, 0); p.add(bake(parts)); body.add(p); return p; };
  const arm = [[cyl(0.1, 0.09, 0.72, 8), look.arms, [0, -0.36, 0]], [ball(0.13, 8), C.skin, [0, -0.76, 0]]];
  const leg = [[cyl(0.15, 0.13, 0.4, 8), look.legs, [0, -0.15, 0]], [cyl(0.12, 0.1, 0.75, 8), look.shins, [0, -0.62, 0]], [box(0.24, 0.12, 0.42), look.shoes, [0, -1.02, -0.08]]];
  const armL = limb(-0.38, 1.84, arm), armR = limb(0.38, 1.84, arm), legL = limb(-0.17, 1.08, leg), legR = limb(0.17, 1.08, leg);
  const cape = new THREE.Group();
  cape.position.set(0, 1.92, 0.24);
  cape.add(bake([0, 1, 2, 3, 4].map(i => [box((0.66 + i * 0.05) * look.capeWidth, 0.26, 0.05), look.cape[i % 2], [0, -0.13 - i * 0.25, 0]])));
  body.add(cape);

  g.bubble = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 14), new THREE.MeshBasicMaterial({ color: '#dffcff', transparent: true, opacity: 0.32, depthWrite: false }));
  g.bubble.position.y = 1.4;
  g.bubble.visible = false;
  g.add(g.bubble);

  g.pose = (t, lean, arms) => {
    const s = Math.sin(t);
    body.position.y = Math.abs(Math.cos(t)) * 0.16;
    body.rotation.z = -lean * 0.32;
    body.rotation.x = -0.1;
    legL.rotation.x = s * 0.95; legR.rotation.x = -s * 0.95;
    // Arms swing while running, and copy the player's when they lift them.
    const lift = (a, limbObj, side, swing) => {
      const up = a > 0.7 ? a : 0.22;
      limbObj.rotation.z += (side * up - limbObj.rotation.z) * 0.3;
      limbObj.rotation.x = a > 0.7 ? 0 : swing;
    };
    lift(arms[0], armL, -1, -s * 1.1);
    lift(arms[1], armR, 1, s * 1.1);
    cape.rotation.x = -0.75 + Math.sin(t * 1.3) * 0.16;
    cape.rotation.z = lean * 0.3;
  };
  return g;
}

