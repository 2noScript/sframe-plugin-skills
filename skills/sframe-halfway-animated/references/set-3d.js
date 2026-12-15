import * as THREE from "three";

export const CAMERA_SHOTS = {
  wideTwoShot: { x: 0, y: 1.55, z: 5.2, lookY: 1.1 },
  mediumFocus: { x: 0, y: 1.45, z: 3.4, lookY: 1.15 },
  pulledBackPillar: { x: 0, y: 2.35, z: 7.4, lookY: 2.1 },
};

const THEMES = {
  twilightStreet: { sky: "#352847", fog: "#5e4363", ground: "#2c313d", bldg: "#1b202b", windowGlow: "#ffb74d" },
  ruinedCity: { sky: "#1d2638", fog: "#324154", ground: "#2b3340", bldg: "#1a2230", windowGlow: "#66e3ff" },
  dojo: { sky: "#d9b382", fog: "#c99a64", ground: "#7d4f2a", bldg: "#4d311c", windowGlow: "#ffe082" },
};

/**
 * Build a modular 3D cel-shaded set with ground plane (receiveShadow), perspective markings,
 * background buildings with emissive window glow, streetlights, and atmospheric fog.
 */
export function createCelSet(scene, themeName = "twilightStreet") {
  const palette = THEMES[themeName] || THEMES.twilightStreet;
  scene.background = new THREE.Color(palette.sky);
  scene.fog = new THREE.FogExp2(palette.fog, 0.045);

  const group = new THREE.Group();
  scene.add(group);

  const geometries = [];
  const materials = [];
  const tGeo = (g) => { geometries.push(g); return g; };
  const tMat = (m) => { materials.push(m); return m; };

  // Ground plane receiving cast shadows
  const ground = new THREE.Mesh(
    tGeo(new THREE.PlaneGeometry(24, 24)),
    tMat(new THREE.MeshLambertMaterial({ color: palette.ground }))
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  // Perspective crosswalk / lane markings
  const stripeMat = tMat(new THREE.MeshBasicMaterial({ color: "#d8dce6", transparent: true, opacity: 0.25 }));
  for (let i = -3; i <= 3; i += 1) {
    const stripe = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(0.45, 2.2)), stripeMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(i * 0.9, 0.01, 0.5);
    group.add(stripe);
  }

  // Buildings & emissive amber/cyan windows receding in Z
  const bldgMat = tMat(new THREE.MeshLambertMaterial({ color: palette.bldg }));
  const winMat = tMat(new THREE.MeshBasicMaterial({ color: palette.windowGlow }));
  for (const [bx, bh, bz] of [[-2.7, 3.8, -4.5], [-1.2, 4.6, -5.4], [1.4, 4.1, -5.0], [2.8, 3.4, -4.3]]) {
    const box = new THREE.Mesh(tGeo(new THREE.BoxGeometry(1.15, bh, 0.95)), bldgMat);
    box.position.set(bx, bh / 2, bz);
    box.castShadow = true;
    box.receiveShadow = true;
    group.add(box);

    const win = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(0.55, 0.4)), winMat);
    win.position.set(bx, bh * 0.65, bz + 0.49);
    group.add(win);
  }

  // Streetlight poles + glowing heads
  const poleMat = tMat(new THREE.MeshLambertMaterial({ color: "#151821" }));
  for (const px of [-2.1, 2.1]) {
    const pole = new THREE.Mesh(tGeo(new THREE.CylinderGeometry(0.04, 0.05, 3.2, 8)), poleMat);
    pole.position.set(px, 1.6, -2.6);
    pole.castShadow = true;
    group.add(pole);

    const lamp = new THREE.Mesh(tGeo(new THREE.SphereGeometry(0.14, 12, 12)), winMat);
    lamp.position.set(px, 3.2, -2.6);
    group.add(lamp);
  }

  return {
    group,
    dispose() {
      scene.remove(group);
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
    },
  };
}

/**
 * Mount a 2D puppet CanvasTexture onto a vertical 3D plane with castShadow = true.
 */
export function createStandee2D(tex, width = 1.45, height = 1.82, x = 0, z = 0) {
  const geo = new THREE.PlaneGeometry(width, height);
  geo.translate(0, height / 2, 0);
  const mat = new THREE.MeshLambertMaterial({
    map: tex,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, 0.02, z);
  mesh.castShadow = true;

  return {
    mesh,
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}
