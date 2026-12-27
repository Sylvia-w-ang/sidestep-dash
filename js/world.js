// The scene: builds whichever map it is given a little ahead of the runner and clears it away behind.
import { THREE, bake, far, wet, bag, rnd, pairsOf } from './shapes.js';
import { PICKUP, makeGate, makeRunner } from './props.js';

const CHUNK = 18, AHEAD = 140;

export function makeWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#c9e3cc', 60, 135);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 700);
  const glow = new THREE.HemisphereLight('#fff4dc', '#7fb7a8', 2.0);
  const sun = new THREE.DirectionalLight('#ffe0ac', 2.6);
  sun.position.set(-9, 15, 5);
  sun.target.position.set(0, 0, -12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 26, bottom: -16, near: 1, far: 60 });
  sun.shadow.bias = -0.002;
  scene.add(glow, sun, sun.target);

  const drop = o => { scene.remove(o); o.traverse(m => m.geometry?.dispose()); };
  let map, runner, horizon, disc, water, pairs;
  let made = [], length = 1, deckAt, foamAt, sideAt, gate, goal, paints, kinds, sky = -1;
  const place = (o, at) => { o.at = at; made.push(o); scene.add(o); return o; };
  const stretchAt = at => Math.max(0, Math.min(5, Math.floor(at / length * 6)));

  // Swap everything that belongs to a map: ground, horizon, light and the runner's outfit.
  function dress(next) {
    if (map === next) return;
    if (map) for (const o of [runner, horizon, disc, water]) drop(o);
    map = next;
    pairs = pairsOf(map.paint);
    // The horizon slides past as the run goes on, so new landmarks keep arriving.
    horizon = bake(map.land(), far, false);
    disc = bake([[new THREE.CircleGeometry(map.disc.r, 48), map.disc.colour]], far, false);
    water = bake([[new THREE.PlaneGeometry(500, 300, 20, 60).rotateX(-Math.PI / 2), '#ffffff', [0, map.groundY, -130]]], wet);
    water.castShadow = false;
    runner = makeRunner(map.look);
    glow.groundColor.set(map.light.under);
    scene.add(horizon, disc, water, runner);
  }

  function grow(dist) {
    while (deckAt < dist + AHEAD && deckAt < length + 14) {
      const to = Math.min(deckAt + CHUNK, length + 14);
      place(bake(map.deck(map.stretches[stretchAt((deckAt + to) / 2)], to - deckAt)), (deckAt + to) / 2);
      deckAt = to;
    }
    for (; foamAt < dist + 160; foamAt += 36) {
      const f = bake(map.marks(map.stretches[stretchAt(foamAt)]));
      f.castShadow = false;
      place(f, foamAt);
    }
    for (; gate < 6 && gate * length / 6 < dist + AHEAD; gate++) if (gate) place(makeGate(map, gate), gate * length / 6);
    for (; sideAt < dist + AHEAD && sideAt < length - 6; sideAt += 9) {
      const i = stretchAt(sideAt), build = map.stretches[i].build, s = Math.round(sideAt / 9) % 2 ? 1 : -1;
      const kind = (kinds[i] ??= bag(Object.keys(build)))(), [a, b] = (paints[kind] ??= bag(pairs))();
      const o = place(bake(build[kind](s, a, b)), sideAt + rnd(-1, 1));
      o.position.x = s * rnd(6.6, 7.4);
      o.position.y = map.sideY;
      o.look = [kind, a, b].join(' ');
    }
    if (!goal && length < dist + AHEAD) goal = place(bake(map.finish()), length + 16);
  }

  const A = new THREE.Color(), B = new THREE.Color();
  const blend = (f, pick) => {
    const i = Math.min(4, Math.floor(f * 5));
    return A.set(pick(map.stretches[i])).lerp(B.set(pick(map.stretches[i + 1])), Math.min(1, f * 5 - i));
  };
  function paintSky(f) {
    const step = Math.round(f * 300);
    if (step === sky) return;
    sky = step;
    const [top, mid, low] = [0, 1, 2].map(k => '#' + blend(f, s => s.sky[k]).getHexString());
    document.body.style.background = `linear-gradient(${top},${mid} 34%,${low} 58%)`;
    scene.fog.color.copy(blend(f, s => s.sky[2])).lerp(B.set(mid), 0.35);
    wet.color.copy(blend(f, s => s.sea));
    const { sun: warm, power, glow: air } = map.light, { from, to } = map.disc;
    sun.color.set(warm[0]).lerp(B.set(warm[1]), f);
    sun.intensity = power[0] + (power[1] - power[0]) * f;
    glow.color.set(air[0]).lerp(B.set(air[1]), f);
    disc.position.set(from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f, -340);
    horizon.position.x = -f * 330;
  }

  // Pearls and bonuses are reused; obstacles are built once each and thrown away.
  const pool = {};
  const take = kind => {
    const o = pool[kind]?.pop() ?? PICKUP[kind]();
    o.kind = kind;
    scene.add(o);
    return o;
  };
  const give = o => { if (o.fresh) drop(o); else { scene.remove(o); (pool[o.kind] ??= []).push(o); } };

  const size = () => {
    const w = innerWidth, h = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 68 : 52;
    camera.updateProjectionMatrix();
  };
  addEventListener('resize', size);
  size();

  return {
    get runner() { return runner; }, get map() { return map; }, take, give, add: o => scene.add(o), stretchAt,
    get made() { return made; },
    reset(next, metres) {
      made.forEach(drop);
      dress(next);
      made = []; length = metres; deckAt = -18; foamAt = -18; sideAt = 0; gate = 0; goal = null; paints = {}; kinds = {}; sky = -1;
      this.move(0);
    },
    move(dist) {
      grow(dist);
      made = made.filter(o => {
        o.position.z = dist - o.at;
        if (o.position.z < 28) return true;
        drop(o);
        return false;
      });
      paintSky(Math.max(0, Math.min(1, dist / length)));
    },
    render(x, menu, shake) {
      const wide = innerWidth > innerHeight;
      // On the menu, slide the view so the runner sits beside (or above) the panel.
      const off = menu ? (innerWidth > 640 ? [-innerWidth * 0.19, 0] : [0, innerHeight * 0.36]) : [0, 0];
      camera.setViewOffset(innerWidth, innerHeight, off[0], off[1], innerWidth, innerHeight);
      camera.position.set(x * 0.55 + shake * (Math.random() - 0.5), 4.7 + shake * (Math.random() - 0.5), wide ? 7.4 : 8.6);
      camera.lookAt(x * 0.45, 1.5, -7);
      renderer.render(scene, camera);
    },
  };
}
