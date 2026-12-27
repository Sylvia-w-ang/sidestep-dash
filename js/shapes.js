// Colours, shapes and the baker that every map is built from.
import * as THREE from 'three';
export { THREE };
export const LANE = 2.3;

export const C = { honey: '#e9ad63', honey2: '#dd9a4e', honey3: '#f2bd78', post: '#8a5636', white: '#fff6e6', red: '#e8412f', sea: '#0d7377',
  teal: '#19a0a0', sun: '#ffc94d', ink: '#12343b', skin: '#b9724a', pink: '#ff9d8a', blue: '#2f6fb0' };

// Shared material that curves the world down towards the horizon.
export const makeBent = () => {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  m.onBeforeCompile = bend;
  return m;
};
export const bend = s => {
  s.vertexShader = s.vertexShader.replace('#include <project_vertex>',
    '#include <project_vertex>\n mvPosition.y -= 0.0011 * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;');
};
export const bent = makeBent(), wet = makeBent();
export const far = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (a, b, h, n = 12) => new THREE.CylinderGeometry(a, b, h, n);
export const ball = (r, n = 10) => new THREE.SphereGeometry(r, n, Math.ceil(n * 0.7));
export const ring = (r, t, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, 8, 20, arc);

// parts: [geometry, colour, [x,y,z], [rx,ry,rz]?, [sx,sy,sz]?]
export function bake(parts, material = bent, shadow = true) {
  const pos = [], nor = [], col = [], c = new THREE.Color(), m = new THREE.Matrix4();
  for (const [geo, colour, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]] of parts) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(m.compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s)));
    c.set(colour);
    for (const v of g.attributes.position.array) pos.push(v);
    for (const v of g.attributes.normal.array) nor.push(v);
    for (let i = 0; i < g.attributes.position.count; i++) col.push(c.r, c.g, c.b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(g, material);
  mesh.castShadow = shadow;
  mesh.receiveShadow = shadow;
  mesh.frustumCulled = false; // the bend moves vertices away from their bounds
  return mesh;
}

/* ---------- never the same thing twice ---------- */
export const rnd = (a, b) => a + Math.random() * (b - a);
export const int = (a, b) => Math.floor(rnd(a, b + 1));
export const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
// A bag hands out each of its items once, in random order, before refilling.
export const bag = items => { let left = []; return () => (left.length ? left : (left = shuffle([...items]))).pop(); };
export const TAU = Math.PI * 2, H = Math.PI / 2;
export const cone = (r, h, n = 10) => new THREE.ConeGeometry(r, h, n);
export const dome = r => new THREE.SphereGeometry(r, 12, 6, 0, TAU, 0, H);
export const canopy = (r, h, y, a, b, x = 0) => [...Array(8).keys()].map(i => [new THREE.ConeGeometry(r, h, 3, 1, false, i * Math.PI / 4, Math.PI / 4), i % 2 ? a : b, [x, y, 0]]);
export const wheels = (x, r, c) => [-1, 1].flatMap(s => [[cyl(r, r, 0.12, 14), C.ink, [s * x, r, 0], [0, 0, H]], [cyl(r / 3, r / 3, 0.16, 8), c, [s * x, r, 0], [0, 0, H]]]);

// Every ordered pair of a map's paints: ten paints make 90 colour schemes.
export const pairsOf = paint => paint.flatMap(a => paint.filter(b => b !== a).map(b => [a, b]));
// A colour that looks lit from inside.
export const lit = (c, k = 1.7) => new THREE.Color(c).multiplyScalar(k);

// Short forms used by the maps: shape sizes, colour, position, then turn and stretch.
export const K = (w, h, d, c, x = 0, y = 0, z = 0, ...r) => [box(w, h, d), c, [x, y, z], ...r];
export const Y = (a, b, h, c, x = 0, y = 0, z = 0, n = 10, ...r) => [cyl(a, b, h, n), c, [x, y, z], ...r];
export const O = (r, c, x = 0, y = 0, z = 0, s = [1, 1, 1], n = 9) => [ball(r, n), c, [x, y, z], [0, 0, 0], s];
export const V = (r, h, c, x = 0, y = 0, z = 0, n = 8, ...o) => [cone(r, h, n), c, [x, y, z], ...o];
export const R = (r, c, x = 0, y = 0, z = 0, s = [1, 1, 1]) => [new THREE.DodecahedronGeometry(r), c, [x, y, z], [rnd(0, 3), rnd(0, 3), 0], s];
export const rep = (n, f) => [...Array(n).keys()].flatMap(f);
export const pickKinds = (all, names) => Object.fromEntries(names.split(' ').map(n => [n, all[n]]));

// Far scenery: flat shapes that stand on the horizon.
export const flat = (r, n, c, x, y, z, s = [1, 1, 1], turn = 0) => [new THREE.CircleGeometry(r, n), c, [x, y, z], [0, 0, turn], s];
export const hill = (w, h, n, c, x, y, z) => [new THREE.CircleGeometry(1, n, 0, Math.PI), c, [x, y, z], [0, 0, 0], [w, h, 1]];
export const clouds = (n, c) => rep(n, i => {
  const x = -130 + i * 680 / n + rnd(-10, 10), y = rnd(38, 74), s = rnd(0.9, 2), m = int(3, 6);
  return rep(m, k => { const r = rnd(2, 5) * s; return [flat(r, 24, c, x + (k - m / 2) * 4 * s, y - (5 * s - r) * 0.8, -300 + k * 0.1)]; });
});
export const stars = (n, low = -30) => rep(n, () => [flat(rnd(0.25, 0.9), 5, Math.random() < 0.2 ? '#ffe9a8' : '#ffffff', rnd(-220, 560), rnd(low, 95), -345)]);

// Paired marks down the lane edges, shared by every map.
export const laneMarks = (c, len, w = 0.12) => [-LANE / 2, LANE / 2].flatMap(x => rep(Math.floor(len / 3), i => [K(w, 0.02, 1.5, c, x, 0.01, i * 3 - len / 2 + 1.5)]));
