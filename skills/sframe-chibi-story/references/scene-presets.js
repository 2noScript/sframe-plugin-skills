import * as THREE from 'three';

/**
 * Default grounded stage anchors (y = 0) sized for ~1.5-1.9m chibi standees.
 */
export const stageAnchors = Object.freeze({
  left: Object.freeze([-0.85, 0, 0.2]),
  center: Object.freeze([0, 0, 0]),
  right: Object.freeze([0.85, 0, 0.2]),
  mid_back: Object.freeze([0, 0, -1.15]),
  foreground: Object.freeze([0, 0, 1.15]),
  behind_desk: Object.freeze([-1.65, 0, -1.35]),
  behind_counter: Object.freeze([0, 0, -1.35]),
  on_boat: Object.freeze([0, 0.18, -2.1]),
  on_bed: Object.freeze([1.65, 0.46, -1.45]),
});

const TINT_BY_TIME = {
  morning: '#ffffff',
  afternoon: '#ffffff',
  golden_hour: '#ffe6cf',
  twilight: '#d6c8f0',
  night: '#9eb4e0',
};

function resolveLightingTint(sceneType, spec) {
  if (spec.lighting_tint) return spec.lighting_tint;
  const atmoType = spec.atmosphere?.type;
  if (atmoType === 'rain') return '#b8c9de';
  if (sceneType === 'classroom' || sceneType === 'cozy_room' || sceneType === 'wedding_dream') {
    return '#ffe6cf';
  }
  if (sceneType === 'twilight_street') return '#d6c8f0';
  if (sceneType === 'river_night') return '#9eb4e0';
  if (spec.time_of_day && TINT_BY_TIME[spec.time_of_day]) {
    return TINT_BY_TIME[spec.time_of_day];
  }
  return '#ffffff';
}

const CUSTOM_FALLBACK = {
  sky_top: '#a9d7f5',
  sky_bottom: '#fef3d6',
  ground: '#c79b6b',
  wall: '#f2cf8d',
  accent: '#e07a5f',
  key_light: '#fff4d8',
  hemi_sky: '#d9ecff',
  hemi_ground: '#7e5a3b',
  rim_light: '#ffe4a8',
  key_intensity: 1.45,
  hemi_intensity: 0.88,
  fog_density: 0.02,
  sunbeam_opacity: 0.14,
  ground_style: 'planks',
  backdrop_type: 'open_sky',
  atmosphere: { type: 'dust', count: 36, speed: 0.6 },
};

const PRESET_DEFAULTS = {
  classroom: {
    sky_top: '#9ed2f6',
    sky_bottom: '#fef3d6',
    ground: '#d49d64',
    wall: '#f2cf8d',
    accent: '#2c5a3e',
    key_light: '#fff4d8',
    hemi_sky: '#d9ecff',
    hemi_ground: '#8f633e',
    rim_light: '#ffe4a8',
    key_intensity: 1.55,
    hemi_intensity: 0.9,
    fog_density: 0.022,
    sunbeam_opacity: 0.17,
    ground_style: 'planks',
    backdrop_type: 'indoor_wall',
    atmosphere: { type: 'dust', count: 48, speed: 0.55 },
  },
  twilight_street: {
    sky_top: '#23244f',
    sky_bottom: '#e57a67',
    ground: '#4a475c',
    wall: '#6e5c6b',
    accent: '#ffb84d',
    key_light: '#ffbb88',
    hemi_sky: '#7f78b8',
    hemi_ground: '#382f3c',
    rim_light: '#ff9666',
    key_intensity: 1.15,
    hemi_intensity: 0.78,
    fog_density: 0.036,
    sunbeam_opacity: 0.14,
    ground_style: 'cobble',
    backdrop_type: 'city_horizon',
    atmosphere: { type: 'fireflies', count: 40, speed: 0.8 },
  },
  village_market: {
    sky_top: '#86c8eb',
    sky_bottom: '#fbe7b8',
    ground: '#c79b6b',
    wall: '#e8c493',
    accent: '#c94338',
    key_light: '#ffe9be',
    hemi_sky: '#cfeaff',
    hemi_ground: '#7e5a3b',
    rim_light: '#ffd996',
    key_intensity: 1.5,
    hemi_intensity: 0.88,
    fog_density: 0.02,
    sunbeam_opacity: 0.12,
    ground_style: 'cobble',
    backdrop_type: 'forest_hills',
    atmosphere: { type: 'petals', count: 38, speed: 0.75 },
  },
  river_night: {
    sky_top: '#0f1630',
    sky_bottom: '#2a3c6b',
    ground: '#2b394a',
    wall: '#1e2c3d',
    accent: '#7fe3ff',
    key_light: '#9ec4ff',
    hemi_sky: '#4c66a6',
    hemi_ground: '#161f2b',
    rim_light: '#9cc8ff',
    key_intensity: 0.95,
    hemi_intensity: 0.68,
    fog_density: 0.04,
    sunbeam_opacity: 0.1,
    ground_style: 'cobble',
    backdrop_type: 'waterfront',
    atmosphere: { type: 'fireflies', count: 52, speed: 0.9 },
  },
  cozy_room: {
    sky_top: '#f4d9c6',
    sky_bottom: '#fff4e6',
    ground: '#b88860',
    wall: '#f7e5d0',
    accent: '#e07a5f',
    key_light: '#ffe7c4',
    hemi_sky: '#fff0dd',
    hemi_ground: '#7d563c',
    rim_light: '#ffdca8',
    key_intensity: 1.35,
    hemi_intensity: 0.95,
    fog_density: 0.018,
    sunbeam_opacity: 0.16,
    ground_style: 'planks',
    backdrop_type: 'indoor_wall',
    atmosphere: { type: 'dust', count: 36, speed: 0.45 },
  },
  wedding_dream: {
    sky_top: '#8f1c2e',
    sky_bottom: '#f5b873',
    ground: '#b8293d',
    wall: '#7a1626',
    accent: '#ffd166',
    key_light: '#ffe1a8',
    hemi_sky: '#ffccd5',
    hemi_ground: '#59111e',
    rim_light: '#ffd166',
    key_intensity: 1.45,
    hemi_intensity: 0.88,
    fog_density: 0.022,
    sunbeam_opacity: 0.2,
    ground_style: 'planks',
    backdrop_type: 'open_sky',
    atmosphere: { type: 'petals', count: 64, speed: 0.85 },
  },
};

function seededUnit(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createPaperTexture(hexColor, seedOffset = 0) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = hexColor;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 900; i += 1) {
    const x = seededUnit(i * 3 + seedOffset) * 256;
    const y = seededUnit(i * 3 + 1 + seedOffset) * 256;
    const r = 0.6 + seededUnit(i * 3 + 2 + seedOffset) * 1.4;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(59,42,38,0.05)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createFloorPatternTexture(hexColor, pattern = 'planks') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = hexColor;
  ctx.fillRect(0, 0, 512, 512);

  if (pattern === 'planks') {
    const plankH = 64;
    for (let row = 0; row < 8; row += 1) {
      const y = row * plankH;
      ctx.fillStyle = row % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(59,42,38,0.06)';
      ctx.fillRect(0, y, 512, plankH);
      ctx.strokeStyle = 'rgba(59,42,38,0.28)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();

      const offset = (row % 2) * 128 + 64;
      for (let x = offset; x < 512; x += 256) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + plankH);
        ctx.stroke();
      }
    }
  } else if (pattern === 'cobble' || pattern === 'tile') {
    const tileW = pattern === 'tile' ? 64 : 64;
    const tileH = pattern === 'tile' ? 64 : 48;
    ctx.strokeStyle = 'rgba(30,24,34,0.34)';
    ctx.lineWidth = 3;
    for (let row = 0; row < 12; row += 1) {
      const y = row * tileH;
      const shift = pattern === 'tile' ? 0 : (row % 2) * (tileW / 2);
      for (let col = -1; col < 10; col += 1) {
        const x = col * tileW + shift;
        ctx.fillStyle = seededUnit(row * 17 + col) > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(25,20,30,0.07)';
        ctx.beginPath();
        ctx.roundRect(x + 3, y + 3, tileW - 6, tileH - 6, pattern === 'tile' ? 4 : 10);
        ctx.fill();
        ctx.stroke();
      }
    }
  } else {
    // Organic grass/sand/snow speckles
    for (let i = 0; i < 650; i += 1) {
      const x = seededUnit(i * 7 + 1) * 512;
      const y = seededUnit(i * 7 + 2) * 512;
      const r = 1.2 + seededUnit(i * 7 + 3) * 3.0;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(40,35,30,0.06)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

function createChalkboardTexture(boardHex) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = boardHex;
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(42, 34, 428, 180);

  ctx.strokeStyle = 'rgba(253,248,232,0.82)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(56, 74);
  ctx.lineTo(220, 74);
  ctx.moveTo(56, 114);
  ctx.lineTo(190, 114);
  ctx.moveTo(56, 154);
  ctx.lineTo(245, 154);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(395, 115, 36, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(395 + Math.cos(a) * 44, 115 + Math.sin(a) * 44);
    ctx.lineTo(395 + Math.cos(a) * 56, 115 + Math.sin(a) * 56);
    ctx.stroke();
  }

  return new THREE.CanvasTexture(canvas);
}

function createAwningStripeTexture(colorA, colorB) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const stripes = 8;
  const w = 256 / stripes;
  for (let i = 0; i < stripes; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fillRect(i * w, 0, w + 1, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

function createDoubleHappinessTexture(bgHex, fgHex) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = bgHex;
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = fgHex;
  ctx.stroke();

  ctx.fillStyle = fgHex;
  ctx.font = 'bold 138px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('囍', 128, 134);

  return new THREE.CanvasTexture(canvas);
}

function makeTracker() {
  const geometries = [];
  const materials = [];
  const textures = [];

  return {
    trackGeo(g) {
      geometries.push(g);
      return g;
    },
    trackMat(m) {
      materials.push(m);
      return m;
    },
    trackTex(t) {
      if (t) textures.push(t);
      return t;
    },
    disposeAll() {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
    },
  };
}

function makeMatteMaterial(tracker, hex, opts = {}) {
  const tex = opts.map
    ? opts.map
    : opts.paperTex
      ? tracker.trackTex(createPaperTexture(hex, opts.seed || 1))
      : null;
  return tracker.trackMat(
    new THREE.MeshStandardMaterial({
      color: tex ? '#ffffff' : hex,
      map: tex || null,
      roughness: opts.roughness ?? 0.88,
      metalness: opts.metalness ?? 0.04,
      emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color(0x000000),
      emissiveIntensity: opts.emissiveIntensity ?? 0,
      transparent: Boolean(opts.transparent),
      opacity: opts.opacity ?? 1,
      side: opts.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
    }),
  );
}

function addChunkyBox(parent, tracker, w, h, d, mat, pos, rotY = 0, cast = true, receive = true) {
  const mesh = new THREE.Mesh(tracker.trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.y = rotY;
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

function addWindowWithMullions(parent, tracker, pos, rotY, skyHex, frameHex) {
  const group = new THREE.Group();
  group.position.set(pos[0], pos[1], pos[2]);
  group.rotation.y = rotY;

  const frameMat = makeMatteMaterial(tracker, frameHex);
  const glassMat = makeMatteMaterial(tracker, skyHex, {
    emissive: skyHex,
    emissiveIntensity: 0.45,
    roughness: 0.4,
  });

  addChunkyBox(group, tracker, 1.32, 1.52, 0.06, glassMat, [0, 0, 0], 0, false, false);
  addChunkyBox(group, tracker, 1.46, 0.1, 0.14, frameMat, [0, 0.78, 0.03]);
  addChunkyBox(group, tracker, 1.46, 0.12, 0.18, frameMat, [0, -0.78, 0.04]);
  addChunkyBox(group, tracker, 0.1, 1.62, 0.14, frameMat, [-0.68, 0, 0.03]);
  addChunkyBox(group, tracker, 0.1, 1.62, 0.14, frameMat, [0.68, 0, 0.03]);
  addChunkyBox(group, tracker, 0.06, 1.5, 0.1, frameMat, [0, 0, 0.03]);
  addChunkyBox(group, tracker, 1.32, 0.06, 0.1, frameMat, [0, 0.08, 0.03]);

  parent.add(group);
  return group;
}

function addDiagonalSunbeam(parent, tracker, pos, rotZ, hexColor, opacity) {
  if (opacity <= 0) return null;
  const beamMat = makeMatteMaterial(tracker, hexColor, {
    transparent: true,
    opacity,
    emissive: hexColor,
    emissiveIntensity: 0.35,
    doubleSided: true,
  });
  const beam = new THREE.Mesh(tracker.trackGeo(new THREE.ConeGeometry(1.75, 5.8, 20, 1, true)), beamMat);
  beam.position.set(pos[0], pos[1], pos[2]);
  beam.rotation.z = rotZ;
  parent.add(beam);
  return beam;
}

function addPaperTree(parent, tracker, foliageHex, trunkHex, pos, scale = 1, variant = 'round') {
  const group = new THREE.Group();
  group.position.set(pos[0], pos[1], pos[2]);
  group.scale.setScalar(scale);

  const trunkMat = makeMatteMaterial(tracker, trunkHex);
  const leafMat = makeMatteMaterial(tracker, foliageHex);

  const trunk = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.11, 0.16, 0.9, 10)), trunkMat);
  trunk.position.y = 0.45;
  trunk.castShadow = true;
  group.add(trunk);

  if (variant === 'pine') {
    for (const [y, r, h] of [[1.05, 0.56, 0.72], [1.48, 0.42, 0.62], [1.85, 0.28, 0.52]]) {
      const cone = new THREE.Mesh(tracker.trackGeo(new THREE.ConeGeometry(r, h, 14)), leafMat);
      cone.position.y = y;
      cone.castShadow = true;
      cone.receiveShadow = true;
      group.add(cone);
    }
  } else {
    const puffs = [
      [0, 1.2, 0, 0.54],
      [-0.34, 1.0, 0.08, 0.38],
      [0.34, 1.02, -0.05, 0.4],
      [0, 1.52, 0.04, 0.34],
    ];
    for (const [px, py, pz, r] of puffs) {
      const puff = new THREE.Mesh(tracker.trackGeo(new THREE.SphereGeometry(r, 14, 12)), leafMat);
      puff.position.set(px, py, pz);
      puff.castShadow = true;
      puff.receiveShadow = true;
      group.add(puff);
    }
  }
  parent.add(group);
  return group;
}

function addPaperCloud(parent, tracker, pos, scale = 1) {
  const group = new THREE.Group();
  group.position.set(pos[0], pos[1], pos[2]);
  group.scale.setScalar(scale);
  const cloudMat = makeMatteMaterial(tracker, '#fffaf0', { roughness: 0.95 });
  for (const [x, y, r] of [[-0.4, 0, 0.34], [0, 0.14, 0.44], [0.42, 0.02, 0.32]]) {
    const mesh = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(r, r, 0.08, 16)), cloudMat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, 0);
    group.add(mesh);
  }
  parent.add(group);
  return group;
}

function addPottedPlant(parent, tracker, pos, potHex = '#c86a4b', leafHex = '#599b52') {
  const group = new THREE.Group();
  group.position.set(pos[0], pos[1], pos[2]);
  const potMat = makeMatteMaterial(tracker, potHex);
  const leafMat = makeMatteMaterial(tracker, leafHex);

  const pot = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.22, 0.16, 0.34, 12)), potMat);
  pot.position.y = 0.17;
  pot.castShadow = true;
  pot.receiveShadow = true;
  group.add(pot);

  for (const [lx, ly, lz, r] of [[0, 0.48, 0, 0.18], [-0.12, 0.42, 0.06, 0.14], [0.12, 0.44, -0.04, 0.14]]) {
    const leaf = new THREE.Mesh(tracker.trackGeo(new THREE.SphereGeometry(r, 12, 10)), leafMat);
    leaf.position.set(lx, ly, lz);
    leaf.castShadow = true;
    group.add(leaf);
  }
  parent.add(group);
  return group;
}

function addLantern(parent, tracker, pos, glowHex = '#ffd275') {
  const group = new THREE.Group();
  group.position.set(pos[0], pos[1], pos[2]);

  const capMat = makeMatteMaterial(tracker, '#3b2a26');
  const bodyMat = makeMatteMaterial(tracker, glowHex, {
    emissive: glowHex,
    emissiveIntensity: 0.78,
    roughness: 0.65,
  });

  const body = new THREE.Mesh(tracker.trackGeo(new THREE.SphereGeometry(0.18, 14, 12)), bodyMat);
  body.scale.set(1, 1.25, 1);
  group.add(body);

  const capTop = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.1, 0.12, 0.05, 10)), capMat);
  capTop.position.y = 0.22;
  group.add(capTop);

  const capBot = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.11, 0.09, 0.05, 10)), capMat);
  capBot.position.y = -0.22;
  group.add(capBot);

  parent.add(group);
  return group;
}

function addDeskWithChairAndBooks(parent, tracker, pos, woodMat, creamMat, bookHex) {
  const group = new THREE.Group();
  group.position.set(pos[0], pos[1], pos[2]);

  addChunkyBox(group, tracker, 1.08, 0.07, 0.66, woodMat, [0, 0.64, 0]);
  addChunkyBox(group, tracker, 0.96, 0.16, 0.54, woodMat, [0, 0.53, 0]);
  for (const lx of [-0.42, 0.42]) {
    for (const lz of [-0.24, 0.24]) {
      addChunkyBox(group, tracker, 0.07, 0.6, 0.07, creamMat, [lx, 0.3, lz]);
    }
  }
  addChunkyBox(group, tracker, 0.24, 0.05, 0.32, makeMatteMaterial(tracker, bookHex), [-0.24, 0.7, 0.04], 0.12);
  addChunkyBox(group, tracker, 0.22, 0.04, 0.28, creamMat, [-0.24, 0.745, 0.04], -0.08);
  const cup = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.05, 0.045, 0.12, 10)), makeMatteMaterial(tracker, '#e07a5f'));
  cup.position.set(0.32, 0.73, -0.14);
  cup.castShadow = true;
  group.add(cup);

  addChunkyBox(group, tracker, 0.48, 0.06, 0.44, woodMat, [0, 0.38, 0.48]);
  addChunkyBox(group, tracker, 0.48, 0.42, 0.06, woodMat, [0, 0.62, 0.68]);
  for (const cx of [-0.18, 0.18]) {
    addChunkyBox(group, tracker, 0.05, 0.38, 0.05, creamMat, [cx, 0.19, 0.3]);
    addChunkyBox(group, tracker, 0.05, 0.38, 0.05, creamMat, [cx, 0.19, 0.66]);
  }

  parent.add(group);
  return group;
}

/**
 * Modular Block 1: Build a grounded, shadow-receiving chibi ground plane.
 */
export function buildChibiGround(root, tracker, spec = {}, palette = CUSTOM_FALLBACK) {
  const style = spec.ground_style || palette.ground_style || 'planks';
  const usePaper = spec.use_paperkit_textures !== false;
  const floorTex = usePaper
    ? tracker.trackTex(createFloorPatternTexture(palette.ground, style))
    : null;
  const groundMat = makeMatteMaterial(tracker, palette.ground, {
    map: floorTex,
    paperTex: !floorTex && usePaper,
    seed: 3,
  });
  const ground = new THREE.Mesh(tracker.trackGeo(new THREE.PlaneGeometry(18, 18)), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.receiveShadow = true;
  root.add(ground);
  return ground;
}

/**
 * Modular Block 2: Build a chibi-proportioned backdrop (indoor walls, city skyline, forest hills, waterfront, rooftop, or open sky).
 */
export function buildChibiBackdrop(root, tracker, spec = {}, palette = CUSTOM_FALLBACK) {
  const type = spec.backdrop_type || palette.backdrop_type || 'open_sky';
  const usePaper = spec.use_paperkit_textures !== false;
  const wallMat = makeMatteMaterial(tracker, palette.wall, { paperTex: usePaper, seed: 11 });
  const accentMat = makeMatteMaterial(tracker, palette.accent, { paperTex: usePaper, seed: 23 });
  const group = new THREE.Group();

  if (type === 'indoor_wall') {
    addChunkyBox(group, tracker, 9.8, 4.8, 0.3, wallMat, [0, 2.4, -2.5], 0, false, true);
    addChunkyBox(group, tracker, 0.3, 4.8, 8.2, wallMat, [-4.7, 2.4, 1.2], 0, false, true);
  } else if (type === 'city_horizon') {
    addChunkyBox(group, tracker, 3.2, 4.0, 2.0, wallMat, [-2.85, 2.0, -2.5]);
    addChunkyBox(group, tracker, 3.2, 4.4, 2.0, wallMat, [2.85, 2.2, -2.5]);
    addChunkyBox(group, tracker, 2.2, 3.0, 1.4, accentMat, [0, 1.5, -3.6], 0, false, true);
  } else if (type === 'forest_hills') {
    const hillMat = makeMatteMaterial(tracker, palette.wall, { paperTex: usePaper, seed: 19 });
    for (const [hx, hy, hz, r] of [[-3.2, 0.4, -4.4, 2.4], [2.8, 0.5, -4.6, 2.6], [0, 0.2, -5.2, 3.1]]) {
      const hill = new THREE.Mesh(tracker.trackGeo(new THREE.SphereGeometry(r, 18, 12)), hillMat);
      hill.position.set(hx, hy, hz);
      hill.scale.set(1.4, 0.7, 0.6);
      group.add(hill);
    }
  } else if (type === 'waterfront') {
    const waterMat = makeMatteMaterial(tracker, '#1f4970', { roughness: 0.25, metalness: 0.15 });
    const water = new THREE.Mesh(tracker.trackGeo(new THREE.PlaneGeometry(16, 4.8)), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, 0.015, -3.1);
    water.receiveShadow = true;
    group.add(water);
  } else if (type === 'rooftop_sky') {
    addChunkyBox(group, tracker, 9.6, 0.7, 0.22, wallMat, [0, 0.35, -2.2]);
    addPaperCloud(group, tracker, [-2.5, 3.5, -3.5], 1.1);
    addPaperCloud(group, tracker, [2.4, 3.8, -3.8], 0.95);
  } else if (type === 'open_sky') {
    addPaperCloud(group, tracker, [-2.4, 3.7, -2.4], 0.95);
    addPaperCloud(group, tracker, [2.5, 3.9, -2.6], 0.85);
  }

  root.add(group);
  return group;
}

/**
 * Modular Block 3: Build a single chunky chibi 3D prop from a string name or `{ type, pos, rotY, scale, color }` spec.
 */
export function buildChibiProp(root, tracker, propSpec, palette = CUSTOM_FALLBACK) {
  const isObj = typeof propSpec === 'object' && propSpec !== null;
  const type = isObj ? propSpec.type : String(propSpec);
  const pos = (isObj && propSpec.pos) || [0, 0, -1.2];
  const rotY = (isObj && propSpec.rotY) || 0;
  const scale = (isObj && propSpec.scale) || 1;
  const color = (isObj && propSpec.color) || palette.accent;

  const woodMat = makeMatteMaterial(tracker, '#8d5b3c', { paperTex: true, seed: 37 });
  const creamMat = makeMatteMaterial(tracker, '#fdf2df', { roughness: 0.92 });
  const accentMat = makeMatteMaterial(tracker, color, { paperTex: true, seed: 29 });

  if (type === 'tree') return addPaperTree(root, tracker, color || '#5ea355', '#784c32', pos, scale, 'round');
  if (type === 'pine_tree') return addPaperTree(root, tracker, color || '#3f7d4c', '#5c3c28', pos, scale, 'pine');
  if (type === 'cloud') return addPaperCloud(root, tracker, pos, scale);
  if (type === 'potted_plant') return addPottedPlant(root, tracker, pos, '#c86a4b', color || '#599b52');
  if (type === 'lantern') return addLantern(root, tracker, pos, color || '#ffd275');
  if (type === 'window') return addWindowWithMullions(root, tracker, pos, rotY, palette.sky_top, '#7c4e32');
  if (type === 'sunbeam') return addDiagonalSunbeam(root, tracker, pos, -0.4, palette.key_light, 0.16);
  if (type === 'desk') return addDeskWithChairAndBooks(root, tracker, pos, woodMat, creamMat, color || '#4a7c9b');

  if (type === 'table' || type === 'cafe_table') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.scale.setScalar(scale);
    const top = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 18)), woodMat);
    top.position.y = 0.65;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);
    const leg = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.07, 0.1, 0.65, 10)), creamMat);
    leg.position.y = 0.325;
    leg.castShadow = true;
    g.add(leg);
    root.add(g);
    return g;
  }

  if (type === 'bench') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    addChunkyBox(g, tracker, 1.5, 0.08, 0.5, woodMat, [0, 0.42, 0]);
    addChunkyBox(g, tracker, 1.5, 0.36, 0.07, woodMat, [0, 0.72, -0.22]);
    addChunkyBox(g, tracker, 0.08, 0.42, 0.44, creamMat, [-0.62, 0.21, 0]);
    addChunkyBox(g, tracker, 0.08, 0.42, 0.44, creamMat, [0.62, 0.21, 0]);
    root.add(g);
    return g;
  }

  if (type === 'umbrella') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.scale.setScalar(scale);
    const pole = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 10)), creamMat);
    pole.position.y = 1.1;
    pole.castShadow = true;
    g.add(pole);
    const canopyTex = tracker.trackTex(createAwningStripeTexture(color, '#fffaf0'));
    const canopy = new THREE.Mesh(
      tracker.trackGeo(new THREE.ConeGeometry(1.15, 0.48, 12)),
      makeMatteMaterial(tracker, color, { map: canopyTex, doubleSided: true }),
    );
    canopy.position.y = 2.15;
    canopy.castShadow = true;
    g.add(canopy);
    root.add(g);
    return g;
  }

  if (type === 'snowman') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.scale.setScalar(scale);
    const snowMat = makeMatteMaterial(tracker, '#f8fbff', { roughness: 0.92 });
    const b1 = new THREE.Mesh(tracker.trackGeo(new THREE.SphereGeometry(0.36, 14, 12)), snowMat);
    b1.position.y = 0.34;
    b1.castShadow = true;
    const b2 = new THREE.Mesh(tracker.trackGeo(new THREE.SphereGeometry(0.25, 14, 12)), snowMat);
    b2.position.y = 0.84;
    b2.castShadow = true;
    const scarf = new THREE.Mesh(tracker.trackGeo(new THREE.TorusGeometry(0.2, 0.05, 8, 16)), accentMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.65;
    g.add(b1, b2, scarf);
    root.add(g);
    return g;
  }

  if (type === 'signboard') {
    return addChunkyBox(root, tracker, 1.4, 0.44, 0.12, accentMat, pos, rotY);
  }

  if (type === 'sofa') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    addChunkyBox(g, tracker, 1.65, 0.34, 0.72, accentMat, [0, 0.24, 0]);
    addChunkyBox(g, tracker, 1.65, 0.56, 0.18, accentMat, [0, 0.62, -0.27]);
    addChunkyBox(g, tracker, 0.2, 0.44, 0.72, accentMat, [-0.74, 0.38, 0]);
    addChunkyBox(g, tracker, 0.2, 0.44, 0.72, accentMat, [0.74, 0.38, 0]);
    addChunkyBox(g, tracker, 0.32, 0.26, 0.16, creamMat, [-0.4, 0.48, -0.12], 0.15);
    root.add(g);
    return g;
  }

  if (type === 'bookshelf') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    addChunkyBox(g, tracker, 1.2, 1.85, 0.38, woodMat, [0, 0.925, 0]);
    for (const sy of [0.45, 0.95, 1.45]) {
      addChunkyBox(g, tracker, 1.08, 0.05, 0.34, creamMat, [0, sy, 0.04]);
      addChunkyBox(g, tracker, 0.14, 0.26, 0.22, accentMat, [-0.32, sy + 0.16, 0.04]);
      addChunkyBox(g, tracker, 0.12, 0.24, 0.22, makeMatteMaterial(tracker, '#4a7c9b'), [-0.14, sy + 0.15, 0.04]);
      addChunkyBox(g, tracker, 0.14, 0.28, 0.22, makeMatteMaterial(tracker, '#e9b85c'), [0.18, sy + 0.17, 0.04], -0.12);
    }
    root.add(g);
    return g;
  }

  if (type === 'door') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    addChunkyBox(g, tracker, 1.08, 2.15, 0.16, creamMat, [0, 1.075, 0]);
    addChunkyBox(g, tracker, 0.9, 1.98, 0.12, woodMat, [0, 1.02, 0.03]);
    const knob = new THREE.Mesh(tracker.trackGeo(new THREE.SphereGeometry(0.055, 10, 8)), makeMatteMaterial(tracker, '#ffd166', { metalness: 0.35, roughness: 0.4 }));
    knob.position.set(0.32, 0.98, 0.12);
    g.add(knob);
    root.add(g);
    return g;
  }

  if (type === 'streetlamp') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    const poleMat = makeMatteMaterial(tracker, '#2d2936');
    addChunkyBox(g, tracker, 0.12, 2.9, 0.12, poleMat, [0, 1.45, 0]);
    addChunkyBox(g, tracker, 0.45, 0.08, 0.08, poleMat, [0.2, 2.85, 0]);
    addLantern(g, tracker, [0.4, 2.62, 0], color || '#ffd275');
    root.add(g);
    return g;
  }

  if (type === 'fence') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    for (const fx of [-0.75, -0.25, 0.25, 0.75]) {
      addChunkyBox(g, tracker, 0.12, 0.85, 0.08, creamMat, [fx, 0.425, 0]);
    }
    addChunkyBox(g, tracker, 1.8, 0.09, 0.06, woodMat, [0, 0.65, 0]);
    addChunkyBox(g, tracker, 1.8, 0.09, 0.06, woodMat, [0, 0.3, 0]);
    root.add(g);
    return g;
  }

  if (type === 'car_chibi') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    addChunkyBox(g, tracker, 1.6, 0.5, 0.92, accentMat, [0, 0.4, 0]);
    addChunkyBox(g, tracker, 0.95, 0.42, 0.8, creamMat, [-0.05, 0.82, 0]);
    const wheelMat = makeMatteMaterial(tracker, '#2a2730');
    for (const [wx, wz] of [[-0.5, 0.46], [0.5, 0.46], [-0.5, -0.46], [0.5, -0.46]]) {
      const w = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 14)), wheelMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, 0.18, wz);
      w.castShadow = true;
      g.add(w);
    }
    root.add(g);
    return g;
  }

  if (type === 'bridge') {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    addChunkyBox(g, tracker, 3.2, 0.16, 1.25, woodMat, [0, 0.28, 0]);
    addChunkyBox(g, tracker, 3.2, 0.08, 0.08, accentMat, [0, 0.82, 0.58]);
    addChunkyBox(g, tracker, 3.2, 0.08, 0.08, accentMat, [0, 0.82, -0.58]);
    for (const bx of [-1.4, 0, 1.4]) {
      addChunkyBox(g, tracker, 0.12, 0.65, 0.12, woodMat, [bx, 0.56, 0.58]);
      addChunkyBox(g, tracker, 0.12, 0.65, 0.12, woodMat, [bx, 0.56, -0.58]);
    }
    root.add(g);
    return g;
  }

  if (type === 'sticker_prop') {
    const src = isObj
      ? propSpec.canvas || propSpec.image || (propSpec.imgId && typeof document !== 'undefined' ? document.getElementById(propSpec.imgId) : null)
      : null;
    const w = (isObj && propSpec.width) || 1.0 * scale;
    const h = (isObj && propSpec.height) || 1.0 * scale;
    const rimColor = (isObj && propSpec.rimColor) || '#fdf2df';

    let tex = null;
    if (typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');
      if (ctx) {
        if (src) {
          ctx.fillStyle = rimColor;
          ctx.beginPath();
          ctx.roundRect(20, 20, 472, 472, 44);
          ctx.fill();
          ctx.drawImage(src, 36, 36, 440, 440);
        } else {
          ctx.fillStyle = rimColor;
          ctx.beginPath();
          ctx.roundRect(24, 24, 464, 464, 48);
          ctx.fill();
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.roundRect(44, 44, 424, 424, 36);
          ctx.fill();
        }
        tex = tracker.trackTex(new THREE.CanvasTexture(c));
      }
    }
    const geo = tracker.trackGeo(new THREE.PlaneGeometry(w, h));
    geo.translate(0, h / 2, 0);
    const mat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        map: tex,
        color: tex ? '#ffffff' : rimColor,
        alphaTest: 0.35,
        roughness: 0.85,
        side: THREE.DoubleSide,
      }),
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.y = rotY;
    mesh.castShadow = true;
    root.add(mesh);
    return mesh;
  }

  return addChunkyBox(root, tracker, 0.7 * scale, 0.7 * scale, 0.7 * scale, accentMat, pos, rotY);
}

/**
 * Modular Block 4: Configure directional shadow-casting key light, hemisphere fill, and warm rim light.
 */
export function buildChibiLighting(root, palette = CUSTOM_FALLBACK, mood = CUSTOM_FALLBACK) {
  const hemi = new THREE.HemisphereLight(palette.hemi_sky, palette.hemi_ground, mood.hemi_intensity);
  root.add(hemi);

  const keyLight = new THREE.DirectionalLight(palette.key_light, mood.key_intensity);
  keyLight.position.set(3.2, 5.4, 3.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.left = -4.5;
  keyLight.shadow.camera.right = 4.5;
  keyLight.shadow.camera.top = 4.5;
  keyLight.shadow.camera.bottom = -4.5;
  keyLight.shadow.bias = -0.0005;
  root.add(keyLight);

  const rimLight = new THREE.DirectionalLight(palette.rim_light || '#ffdca8', 0.65);
  rimLight.position.set(-2.8, 3.6, -4.0);
  root.add(rimLight);

  return { hemi, keyLight, rimLight };
}

/**
 * Modular Block 5: Create deterministic atmosphere particle system (`dust`, `rain`, `fireflies`, `petals`, `snow`).
 */
export function buildChibiAtmosphere(root, tracker, atmoCfg, accentHex) {
  const type = atmoCfg?.type || 'none';
  const count = Math.max(0, Math.min(200, atmoCfg?.count ?? 0));
  if (type === 'none' || count === 0) return null;

  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    seeds[i] = i + 1;
    positions[i * 3] = (seededUnit(i * 5 + 1) - 0.5) * 7.2;
    positions[i * 3 + 1] = seededUnit(i * 5 + 2) * 4.2 + 0.15;
    positions[i * 3 + 2] = (seededUnit(i * 5 + 3) - 0.5) * 4.8;
  }

  const geo = tracker.trackGeo(new THREE.BufferGeometry());
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const colorMap = {
    dust: '#fff6db',
    rain: '#b5dfff',
    fireflies: '#ffe878',
    petals: accentHex || '#ffb3c6',
    snow: '#ffffff',
  };
  const mat = tracker.trackMat(
    new THREE.PointsMaterial({
      color: colorMap[type] || '#ffffff',
      size: type === 'rain' ? 0.045 : type === 'petals' || type === 'snow' ? 0.085 : 0.06,
      transparent: true,
      opacity: type === 'fireflies' ? 0.9 : 0.74,
      depthWrite: false,
    }),
  );

  const points = new THREE.Points(geo, mat);
  root.add(points);

  return {
    type,
    count,
    speed: atmoCfg.speed ?? 0.7,
    points,
    seeds,
  };
}

function buildPresetProps(root, tracker, type, cfg, mood, usePaper) {
  const wallMat = makeMatteMaterial(tracker, cfg.wall, { paperTex: usePaper, seed: 11 });
  const accentMat = makeMatteMaterial(tracker, cfg.accent, { paperTex: usePaper, seed: 23 });
  const woodMat = makeMatteMaterial(tracker, '#8d5b3c', { paperTex: usePaper, seed: 37 });
  const creamMat = makeMatteMaterial(tracker, '#fdf2df', { roughness: 0.92 });

  if (type === 'classroom') {
    addChunkyBox(root, tracker, 9.6, 0.95, 0.34, woodMat, [0, 0.475, -2.47], 0, false, true);
    const chalkTex = tracker.trackTex(createChalkboardTexture(cfg.accent));
    const chalkMat = makeMatteMaterial(tracker, cfg.accent, { map: chalkTex, roughness: 0.9 });
    addChunkyBox(root, tracker, 4.25, 1.95, 0.14, woodMat, [0, 2.2, -2.28]);
    addChunkyBox(root, tracker, 3.92, 1.64, 0.16, chalkMat, [0, 2.2, -2.25], 0, false, true);
    addChunkyBox(root, tracker, 4.1, 0.08, 0.22, woodMat, [0, 1.25, -2.18]);
    addChunkyBox(root, tracker, 0.24, 0.07, 0.12, creamMat, [-0.8, 1.32, -2.15]);

    addWindowWithMullions(root, tracker, [-4.52, 2.45, -0.65], Math.PI / 2, cfg.sky_top, '#7c4e32');
    addWindowWithMullions(root, tracker, [-4.52, 2.45, 1.35], Math.PI / 2, cfg.sky_bottom, '#7c4e32');
    addDiagonalSunbeam(root, tracker, [-2.1, 2.35, -0.4], -0.45, cfg.key_light, mood.sunbeam_opacity);

    addDeskWithChairAndBooks(root, tracker, [-1.65, 0, -0.85], woodMat, creamMat, '#4a7c9b');
    addDeskWithChairAndBooks(root, tracker, [1.65, 0, -0.85], woodMat, creamMat, '#c95d63');
    addPottedPlant(root, tracker, [-2.55, 0, 1.35]);
    addPottedPlant(root, tracker, [2.6, 0, -1.85]);
    addPaperCloud(root, tracker, [-2.4, 3.7, -2.0], 0.9);
    addPaperCloud(root, tracker, [2.5, 3.85, -2.1], 0.8);
  } else if (type === 'twilight_street') {
    const awningTex = tracker.trackTex(createAwningStripeTexture(cfg.accent, '#fdf2df'));
    const awningMat = makeMatteMaterial(tracker, cfg.accent, { map: awningTex });

    addChunkyBox(root, tracker, 3.6, 0.28, 0.95, awningMat, [-2.85, 2.35, -1.1]);
    addChunkyBox(root, tracker, 3.6, 0.28, 0.95, awningMat, [2.85, 2.45, -1.1]);
    addWindowWithMullions(root, tracker, [-2.85, 1.45, -1.28], 0, '#ffd480', '#3b2a26');
    addWindowWithMullions(root, tracker, [2.85, 1.5, -1.28], 0, '#ffd480', '#3b2a26');
    addChunkyBox(root, tracker, 1.5, 0.45, 0.12, woodMat, [-2.85, 2.95, -1.24]);
    addChunkyBox(root, tracker, 1.5, 0.45, 0.12, woodMat, [2.85, 3.05, -1.24]);

    const poleMat = makeMatteMaterial(tracker, '#2d2936');
    addChunkyBox(root, tracker, 0.13, 3.0, 0.13, poleMat, [-1.85, 1.5, -1.0]);
    addChunkyBox(root, tracker, 0.45, 0.08, 0.08, poleMat, [-1.65, 2.95, -1.0]);
    addLantern(root, tracker, [-1.45, 2.72, -1.0], cfg.accent);
    addLantern(root, tracker, [1.55, 2.65, -1.0], '#ff9b54');
    addPottedPlant(root, tracker, [-2.35, 0, 1.45], '#584e5e', '#4c7a56');
    addPottedPlant(root, tracker, [2.35, 0, 1.45], '#584e5e', '#4c7a56');
  } else if (type === 'village_market') {
    const canopyTex = tracker.trackTex(createAwningStripeTexture(cfg.accent, '#fff1d0'));
    const canopyMat = makeMatteMaterial(tracker, cfg.accent, { map: canopyTex });

    for (const sx of [-2.2, 2.2]) {
      addChunkyBox(root, tracker, 2.3, 0.85, 1.15, woodMat, [sx, 0.425, -1.75]);
      addChunkyBox(root, tracker, 2.55, 0.24, 1.5, canopyMat, [sx, 2.28, -1.75]);
      addChunkyBox(root, tracker, 0.1, 2.25, 0.1, woodMat, [sx - 1.05, 1.12, -1.25]);
      addChunkyBox(root, tracker, 0.1, 2.25, 0.1, woodMat, [sx + 1.05, 1.12, -1.25]);
      addChunkyBox(root, tracker, 0.42, 0.26, 0.36, creamMat, [sx - 0.45, 0.98, -1.65]);
      addChunkyBox(root, tracker, 0.38, 0.24, 0.34, makeMatteMaterial(tracker, '#e07a5f'), [sx + 0.35, 0.97, -1.65]);
    }
    addPaperTree(root, tracker, '#5ea355', '#784c32', [-3.6, 0, -2.8], 1.15);
    addPaperTree(root, tracker, '#6db560', '#784c32', [3.7, 0, -2.9], 1.05);
    addPaperCloud(root, tracker, [0, 3.9, -3.2], 1.1);
    addPottedPlant(root, tracker, [-2.4, 0, 1.4]);
  } else if (type === 'river_night') {
    const moonRefMat = makeMatteMaterial(tracker, '#cfe5ff', { emissive: '#9ec4ff', emissiveIntensity: 0.5 });
    const moonRef = new THREE.Mesh(tracker.trackGeo(new THREE.CircleGeometry(0.42, 24)), moonRefMat);
    moonRef.rotation.x = -Math.PI / 2;
    moonRef.position.set(1.2, 0.025, -3.2);
    root.add(moonRef);

    addChunkyBox(root, tracker, 6.4, 0.12, 0.12, woodMat, [0, 0.74, -1.25]);
    addChunkyBox(root, tracker, 6.4, 0.08, 0.08, woodMat, [0, 0.42, -1.25]);
    for (const px of [-2.4, -0.8, 0.8, 2.4]) {
      addChunkyBox(root, tracker, 0.14, 0.88, 0.14, woodMat, [px, 0.44, -1.25]);
    }
    addLantern(root, tracker, [-2.4, 1.02, -1.25], '#ffe082');
    addLantern(root, tracker, [2.4, 1.02, -1.25], '#ffe082');
  } else if (type === 'cozy_room') {
    addWindowWithMullions(root, tracker, [-1.9, 2.35, -2.22], 0, '#fff2cf', '#8d5b3c');
    addDiagonalSunbeam(root, tracker, [-1.4, 2.1, -1.2], -0.35, cfg.key_light, mood.sunbeam_opacity);

    const rugMat = makeMatteMaterial(tracker, cfg.accent, { paperTex: usePaper, seed: 41 });
    const rug = new THREE.Mesh(tracker.trackGeo(new THREE.CylinderGeometry(1.75, 1.75, 0.03, 28)), rugMat);
    rug.position.set(0, 0.015, 0.1);
    rug.receiveShadow = true;
    root.add(rug);

    addChunkyBox(root, tracker, 1.45, 0.46, 0.82, woodMat, [1.65, 0.23, -1.45]);
    addLantern(root, tracker, [1.95, 0.72, -1.45], '#ffd79a');
    addPottedPlant(root, tracker, [-2.2, 0, 1.3]);
  } else if (type === 'wedding_dream') {
    addChunkyBox(root, tracker, 0.36, 3.25, 0.36, accentMat, [-1.7, 1.625, -1.85]);
    addChunkyBox(root, tracker, 0.36, 3.25, 0.36, accentMat, [1.7, 1.625, -1.85]);
    addChunkyBox(root, tracker, 4.0, 0.42, 0.42, accentMat, [0, 3.18, -1.85]);

    addChunkyBox(root, tracker, 1.85, 0.02, 5.2, makeMatteMaterial(tracker, '#9e192b'), [0, 0.01, 0.4], 0, false, true);
    addChunkyBox(root, tracker, 1.98, 0.015, 5.25, accentMat, [0, 0.007, 0.4], 0, false, true);

    const xiTex = tracker.trackTex(createDoubleHappinessTexture('#b81d33', '#ffd166'));
    const xiMat = tracker.trackMat(
      new THREE.MeshStandardMaterial({
        map: xiTex,
        color: xiTex ? '#ffffff' : '#ffd166',
        roughness: 0.75,
        side: THREE.DoubleSide,
      }),
    );
    const medallion = new THREE.Mesh(tracker.trackGeo(new THREE.CircleGeometry(0.68, 28)), xiMat);
    medallion.position.set(0, 2.45, -1.68);
    root.add(medallion);
    addLantern(root, tracker, [-1.7, 2.55, -1.35], '#ffcf56');
    addLantern(root, tracker, [1.7, 2.55, -1.35], '#ffcf56');
    addPaperTree(root, tracker, '#ffb3c6', '#6e3f2d', [-3.3, 0, -2.5], 1.1);
    addPaperTree(root, tracker, '#ffb3c6', '#6e3f2d', [3.3, 0, -2.5], 1.1);
  }
}

/**
 * Deterministically update atmosphere particles from elapsed seconds (timeTicks / 120000).
 */
export function updateEnvironmentAtmosphere(env, seconds) {
  const atmo = env?.atmosphere;
  if (!atmo || !atmo.points) return;

  const posAttr = atmo.points.geometry.getAttribute('position');
  const arr = posAttr.array;
  const s = atmo.speed;

  for (let i = 0; i < atmo.count; i += 1) {
    const seed = atmo.seeds[i];
    const baseX = (seededUnit(seed * 5 + 1) - 0.5) * 7.2;
    const baseY = seededUnit(seed * 5 + 2) * 4.2 + 0.15;
    const baseZ = (seededUnit(seed * 5 + 3) - 0.5) * 4.8;

    if (atmo.type === 'rain') {
      const y = ((baseY - seconds * 3.8 * s) % 4.3 + 4.3) % 4.3 + 0.1;
      arr[i * 3] = baseX - seconds * 0.25 * s;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = baseZ;
    } else if (atmo.type === 'petals' || atmo.type === 'snow') {
      const fallSpeed = atmo.type === 'snow' ? 0.5 : 0.65;
      const y = ((baseY - seconds * fallSpeed * s) % 4.2 + 4.2) % 4.2 + 0.12;
      arr[i * 3] = baseX + Math.sin(seconds * 1.6 + seed) * 0.35;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = baseZ + Math.cos(seconds * 1.2 + seed) * 0.2;
    } else if (atmo.type === 'fireflies') {
      arr[i * 3] = baseX + Math.sin(seconds * 1.1 * s + seed) * 0.32;
      arr[i * 3 + 1] = baseY + Math.sin(seconds * 1.7 * s + seed * 1.3) * 0.22;
      arr[i * 3 + 2] = baseZ + Math.cos(seconds * 0.9 * s + seed) * 0.25;
    } else {
      arr[i * 3] = baseX + Math.sin(seconds * 0.5 * s + seed) * 0.18;
      arr[i * 3 + 1] = baseY + Math.cos(seconds * 0.4 * s + seed) * 0.14;
      arr[i * 3 + 2] = baseZ;
    }
  }
  posAttr.needsUpdate = true;
}

/**
 * Create a chibi-matched 3D environment on the provided THREE.Scene.
 * Supports both named presets (`classroom`, `twilight_street`, `village_market`, `river_night`, `cozy_room`, `wedding_dream`)
 * and `"custom"` / arbitrary scenes constructed purely from `spec`.
 */
export function createChibiEnvironment(scene, spec = {}) {
  const requested = spec.scene_type || spec.preset || 'custom';
  const isPreset = Boolean(PRESET_DEFAULTS[requested]);
  const sceneType = isPreset ? requested : 'custom';
  const base = isPreset ? PRESET_DEFAULTS[requested] : CUSTOM_FALLBACK;

  const palette = { ...base, ...(spec.palette || {}) };
  const mood = { ...base, ...(spec.lighting_mood || {}) };

  const tracker = makeTracker();
  const root = new THREE.Group();
  root.name = `chibi-env-${sceneType}`;
  scene.add(root);

  scene.background = new THREE.Color(palette.sky_bottom);
  if (mood.fog_density > 0) {
    scene.fog = new THREE.FogExp2(palette.sky_bottom, mood.fog_density);
  }

  const ground = buildChibiGround(root, tracker, spec, palette);
  buildChibiBackdrop(root, tracker, spec, palette);
  const { hemi, keyLight, rimLight } = buildChibiLighting(root, palette, mood);

  if (isPreset) {
    buildPresetProps(root, tracker, sceneType, palette, mood, spec.use_paperkit_textures !== false);
  }

  // Always render any extra/custom props[] specified in spec
  if (Array.isArray(spec.props)) {
    for (const propSpec of spec.props) {
      buildChibiProp(root, tracker, propSpec, palette);
    }
  }

  const atmoCfg = spec.atmosphere || base.atmosphere;
  const atmosphere = buildChibiAtmosphere(root, tracker, atmoCfg, palette.accent);
  const lightingTint = resolveLightingTint(sceneType, spec);

  return {
    sceneType,
    root,
    keyLight,
    hemiLight: hemi,
    rimLight,
    ground,
    atmosphere,
    lightingTint,
    stageAnchors,
    dispose() {
      scene.remove(root);
      tracker.disposeAll();
    },
  };
}
