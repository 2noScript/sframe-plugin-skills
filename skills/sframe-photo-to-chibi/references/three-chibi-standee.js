import * as THREE from "three";

const INK = "#3b2a26";
const CREAM = "#fdf2df";

function strokeAndFill(ctx, pass, fillStyle, lineW = 8) {
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  if (pass === "rim") {
    ctx.fillStyle = INK;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 34;
    ctx.fill();
    ctx.stroke();
  } else if (pass === "border") {
    ctx.fillStyle = CREAM;
    ctx.strokeStyle = CREAM;
    ctx.lineWidth = 24;
    ctx.fill();
    ctx.stroke();
  } else {
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = lineW;
    ctx.stroke();
  }
}

/**
 * Mode A: Procedural Code Rig `THREE.CanvasTexture` mapped from photo-traits.json.
 */
export function createPhotoChibiTexture(traits, { expr = "happy", pose = "idle" } = {}) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d");

  const skin = traits.skin_hex || "#ece7f0";
  const hair = traits.hair_hex || INK;
  const shirt = traits.outfit_hex || "#dcebe4";
  const hasBun = traits.hair_style === "bun";
  const hasFlaps = traits.hair_style === "flaps" || traits.hair_style === "bob" || traits.hair_style === "long_wavy";

  const draw = (pass) => {
    ctx.save();
    ctx.translate(256, 358);

    // Legs
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(dir * 34, 178);
      if (pose === "run") ctx.rotate(dir * 0.45);
      ctx.beginPath();
      ctx.roundRect(-16, 0, 32, 36, 12);
      strokeAndFill(ctx, pass, "#473733", 7);
      ctx.restore();
    }

    // Arms
    const armMap = {
      handsUp: [-2.4, 2.4],
      hands_up: [-2.4, 2.4],
      wave: [-2.1, 2.1],
      point: [0.35, -1.65],
      hips: [0.7, -0.7],
      think: [0.35, 2.6],
      run: [0.9, -1.1],
      idle: [0.28, -0.28],
    }[pose] || [0.28, -0.28];
    for (const [ax, ang] of [[-64, armMap[0]], [64, armMap[1]]]) {
      ctx.save();
      ctx.translate(ax, 76);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.roundRect(-15, 0, 30, 68, 15);
      strokeAndFill(ctx, pass, shirt, 7);
      ctx.beginPath();
      ctx.arc(0, 70, 15, 0, Math.PI * 2);
      strokeAndFill(ctx, pass, skin, 7);
      ctx.restore();
    }

    // Tunic / Outfit
    ctx.beginPath();
    ctx.moveTo(-64, 52);
    ctx.quadraticCurveTo(-84, 145, -88, 192);
    ctx.lineTo(88, 192);
    ctx.quadraticCurveTo(84, 145, 64, 52);
    ctx.closePath();
    strokeAndFill(ctx, pass, shirt, 8);

    if (hasFlaps) {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.roundRect(dir * 102 - 22, -112, 44, 152, 16);
        strokeAndFill(ctx, pass, hair, 7);
      }
    }
    if (hasBun) {
      ctx.beginPath();
      ctx.arc(0, -184, 42, 0, Math.PI * 2);
      strokeAndFill(ctx, pass, hair, 7);
    }

    // Head
    ctx.beginPath();
    ctx.roundRect(-108, -158, 216, 206, 68);
    strokeAndFill(ctx, pass, skin, 9);

    // Hair bangs
    ctx.beginPath();
    ctx.moveTo(-108, -76);
    ctx.bezierCurveTo(-112, -168, 112, -168, 108, -76);
    ctx.quadraticCurveTo(60, -112, 0, -106);
    ctx.quadraticCurveTo(-60, -112, -108, -76);
    ctx.closePath();
    strokeAndFill(ctx, pass, hair, 7);

    if (pass !== "art") {
      ctx.restore();
      return;
    }

    // Blush cheeks
    ctx.fillStyle = expr === "blush" ? "rgba(236, 98, 118, 0.56)" : "rgba(228, 128, 132, 0.30)";
    ctx.beginPath();
    ctx.ellipse(-68, -24, expr === "blush" ? 22 : 17, expr === "blush" ? 11 : 9, 0, 0, Math.PI * 2);
    ctx.ellipse(68, -24, expr === "blush" ? 22 : 17, expr === "blush" ? 11 : 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes & mouth
    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
    ctx.lineWidth = 7;
    if (expr === "shock" || expr === "panic") {
      for (const dir of [-1, 1]) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        if (expr === "panic") {
          ctx.beginPath();
          ctx.arc(dir * 42, -52, 10, 0, Math.PI * 1.6);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(dir * 42, -52, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.ellipse(0, 4, 17, 21, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expr === "speakOpen" || expr === "speaking_open" || expr === "speakHalf") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.ellipse(0, 1, 15, expr === "speakHalf" ? 9 : 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expr === "smug" || expr === "annoyed") {
      for (const dir of [-1, 1]) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(dir * 42, -48, 16, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(dir * 42, -44, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(dir * 20, expr === "annoyed" ? -64 : -74);
        ctx.lineTo(dir * 60, expr === "annoyed" ? -78 : -76);
        ctx.stroke();
      }
      ctx.beginPath();
      if (expr === "smug") {
        ctx.moveTo(-14, 0);
        ctx.quadraticCurveTo(8, 6, 22, -8);
      } else {
        ctx.moveTo(-16, 6);
        ctx.quadraticCurveTo(0, -4, 16, 6);
      }
      ctx.stroke();
    } else if (expr === "sad") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(dir * 20, -78);
        ctx.lineTo(dir * 60, -68);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 12, 16, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else if (expr === "happy" || expr === "blush") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -46, 17, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, -6, 20, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else {
      // neutral
      if (expr !== "__blank__") {
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(dir * 42, -52, 10, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.moveTo(-14, -4);
        ctx.lineTo(14, -4);
        ctx.stroke();
      }
    }

    if (traits.glasses && expr !== "__blank__") {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 7;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 31, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-11, -52);
      ctx.lineTo(11, -52);
      ctx.stroke();
    }

    ctx.restore();
  };

  draw("rim");
  draw("border");
  draw("art");

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Mount a procedural CanvasTexture onto a Three.js standee with castShadow = true.
 */
export function createThreeStandee(tex, width = 1.25, height = 1.56) {
  const geo = new THREE.PlaneGeometry(width, height);
  geo.translate(0, height / 2, 0);
  const mat = new THREE.MeshLambertMaterial({
    map: tex,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return {
    mesh,
    setMoodTint(hex = "#ffffff") {
      mat.color.set(hex);
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}

/**
 * Mode B: Load a cutout RGBA PNG sticker via THREE.TextureLoader and attach
 * a dynamic Canvas2D mouth/blink overlay plane in 3D space.
 */
export function createPngStandeeWithOverlay(pngUrl, width = 1.25, height = 1.56) {
  const group = new THREE.Group();
  const baseTex = new THREE.TextureLoader().load(pngUrl);
  baseTex.colorSpace = THREE.SRGBColorSpace;

  const baseGeo = new THREE.PlaneGeometry(width, height);
  baseGeo.translate(0, height / 2, 0);
  const baseMat = new THREE.MeshLambertMaterial({
    map: baseTex,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.castShadow = true;
  group.add(baseMesh);

  // Dynamic Canvas2D overlay for 8 Hz lip-sync & idle blink
  const ovCanvas = document.createElement("canvas");
  ovCanvas.width = 256;
  ovCanvas.height = 256;
  const ovCtx = ovCanvas.getContext("2d");
  const ovTex = new THREE.CanvasTexture(ovCanvas);
  ovTex.colorSpace = THREE.SRGBColorSpace;

  const ovGeo = new THREE.PlaneGeometry(width * 0.52, width * 0.52);
  const ovMat = new THREE.MeshBasicMaterial({ map: ovTex, transparent: true, depthWrite: false });
  const ovMesh = new THREE.Mesh(ovGeo, ovMat);
  ovMesh.position.set(0, height * 0.68, 0.015);
  group.add(ovMesh);

  function updateFace({ mouthOpen = 0, blink = false } = {}) {
    ovCtx.clearRect(0, 0, 256, 256);
    ovCtx.strokeStyle = INK;
    ovCtx.fillStyle = "#b84545";
    ovCtx.lineWidth = 7;
    ovCtx.lineCap = "round";

    if (blink) {
      for (const ex of [82, 174]) {
        ovCtx.beginPath();
        ovCtx.moveTo(ex - 18, 92);
        ovCtx.lineTo(ex + 18, 92);
        ovCtx.stroke();
      }
    }
    if (mouthOpen > 0.1) {
      ovCtx.beginPath();
      ovCtx.ellipse(128, 168, 18, 6 + mouthOpen * 16, 0, 0, Math.PI * 2);
      ovCtx.fill();
      ovCtx.stroke();
    }
    ovTex.needsUpdate = true;
  }

  return {
    group,
    updateFace,
    dispose() {
      baseGeo.dispose();
      baseMat.dispose();
      baseTex.dispose();
      ovGeo.dispose();
      ovMat.dispose();
      ovTex.dispose();
    },
  };
}

/**
 * Mode C (Dataset): Swap preloaded `<img>` / Canvas2D expression+pose sprites
 * deterministically by `(expression, pose)` key in Three.js (`castShadow = true`).
 * `spriteMap`: Record<string, HTMLImageElement | HTMLCanvasElement> keyed as `${expression}_${pose}`.
 */
export function createDatasetStandee(spriteMap, width = 1.25, height = 1.56) {
  const texMap = new Map();
  let firstTex = null;

  for (const [key, src] of Object.entries(spriteMap)) {
    const iw = src.naturalWidth || src.width || 512;
    const ih = src.naturalHeight || src.height || 640;
    const c = document.createElement("canvas");
    c.width = iw;
    c.height = ih;
    c.getContext("2d").drawImage(src, 0, 0, iw, ih);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    texMap.set(key, tex);
    if (!firstTex) firstTex = tex;
  }

  const geo = new THREE.PlaneGeometry(width, height);
  geo.translate(0, height / 2, 0);
  const mat = new THREE.MeshLambertMaterial({
    map: firstTex,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;

  function setState(expression = "neutral", pose = "idle") {
    const next = texMap.get(`${expression}_${pose}`) || texMap.get(expression) || firstTex;
    if (next && mat.map !== next) {
      mat.map = next;
      mat.needsUpdate = true;
    }
  }

  return {
    mesh,
    setState,
    setMoodTint(hex = "#ffffff") {
      mat.color.set(hex);
    },
    dispose() {
      geo.dispose();
      mat.dispose();
      for (const t of texMap.values()) t.dispose();
    },
  };
}

/**
 * Render a blank base pose texture (512x640) without eyes/mouth for 3-layer datasets.
 */
export function createBasePoseTexture(traits, pose = "idle") {
  return createPhotoChibiTexture(traits, { expr: "__blank__", pose });
}

/**
 * Render a transparent 512x640 eye layer texture for 3-layer datasets.
 * eyeState: open_neutral | happy_arc | shock_wide | panic_wavy | smug_half |
 *           annoyed_glare | sad_droop | blink_half | blink_closed
 */
export function createEyeLayerTexture(traits, eyeState = "open_neutral") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d");
  ctx.save();
  ctx.translate(256, 358);
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (eyeState === "blink_closed") {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * 42 - 17, -48);
      ctx.lineTo(dir * 42 + 17, -48);
      ctx.stroke();
    }
  } else if (eyeState === "blink_half") {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * 42, -52, 16, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
  } else if (eyeState === "happy_arc") {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * 42, -46, 17, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  } else if (eyeState === "shock_wide" || eyeState === "panic_wavy") {
    for (const dir of [-1, 1]) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(dir * 42, -52, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      if (eyeState === "panic_wavy") {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 10, 0, Math.PI * 1.6);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(dir * 20, -84);
      ctx.lineTo(dir * 60, -90);
      ctx.stroke();
    }
  } else if (eyeState === "smug_half" || eyeState === "annoyed_glare") {
    for (const dir of [-1, 1]) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(dir * 42, -48, 16, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(dir * 42, -44, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(dir * 20, eyeState === "annoyed_glare" ? -64 : -74);
      ctx.lineTo(dir * 60, eyeState === "annoyed_glare" ? -78 : -76);
      ctx.stroke();
    }
  } else if (eyeState === "sad_droop") {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * 42, -52, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(dir * 20, -78);
      ctx.lineTo(dir * 60, -68);
      ctx.stroke();
    }
  } else {
    // open_neutral
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * 42, -52, 11, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (traits?.glasses) {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * 42, -52, 31, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-11, -52);
    ctx.lineTo(11, -52);
    ctx.stroke();
  }

  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Render a transparent 512x640 mouth layer texture for 3-layer datasets.
 * mouthState: closed | half | open_wide | round_u | grin | pout | wavy_panic | frown
 */
export function createMouthLayerTexture(mouthState = "closed") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d");
  ctx.save();
  ctx.translate(256, 358);
  ctx.strokeStyle = INK;
  ctx.fillStyle = "#b84545";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (mouthState === "half") {
    ctx.beginPath();
    ctx.ellipse(0, 1, 15, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mouthState === "open_wide") {
    ctx.beginPath();
    ctx.ellipse(0, 2, 17, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mouthState === "round_u") {
    ctx.beginPath();
    ctx.arc(0, 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mouthState === "grin") {
    ctx.fillStyle = "#944242";
    ctx.beginPath();
    ctx.arc(0, -4, 21, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (mouthState === "pout") {
    ctx.beginPath();
    ctx.moveTo(-10, 4);
    ctx.quadraticCurveTo(0, -2, 10, 4);
    ctx.stroke();
  } else if (mouthState === "wavy_panic") {
    ctx.beginPath();
    ctx.moveTo(-24, -4);
    ctx.lineTo(-8, 10);
    ctx.lineTo(0, 0);
    ctx.lineTo(8, 10);
    ctx.lineTo(24, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (mouthState === "frown") {
    ctx.beginPath();
    ctx.arc(0, 12, 16, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else {
    // closed
    ctx.beginPath();
    ctx.moveTo(-14, -2);
    ctx.lineTo(14, -2);
    ctx.stroke();
  }

  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Mode D (3-Layer Dataset Standee): Mounts 3 Z-stacked PlaneGeometry planes
 * (base z=0, eyes z=0.004, mouth z=0.008) with independent pose/eye/mouth swaps.
 * `layerMaps`: { base: Record<string, img|canvas>, eyes: Record<string, img|canvas>, mouths: Record<string, img|canvas> }
 */
export function createLayeredStandee(layerMaps, width = 1.25, height = 1.56) {
  const toTex = (src) => {
    const iw = src.naturalWidth || src.width || 512;
    const ih = src.naturalHeight || src.height || 640;
    const c = document.createElement("canvas");
    c.width = iw;
    c.height = ih;
    c.getContext("2d").drawImage(src, 0, 0, iw, ih);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  };

  const buildMap = (dict) => {
    const m = new Map();
    let first = null;
    for (const [k, src] of Object.entries(dict || {})) {
      const t = toTex(src);
      m.set(k, t);
      if (!first) first = t;
    }
    return { map: m, first };
  };

  const baseSet = buildMap(layerMaps.base);
  const eyeSet = buildMap(layerMaps.eyes);
  const mouthSet = buildMap(layerMaps.mouths);

  const geo = new THREE.PlaneGeometry(width, height);
  geo.translate(0, height / 2, 0);

  const baseMat = new THREE.MeshLambertMaterial({ map: baseSet.first, alphaTest: 0.45, side: THREE.DoubleSide });
  const eyeMat = new THREE.MeshBasicMaterial({ map: eyeSet.first, transparent: true, depthWrite: false });
  const mouthMat = new THREE.MeshBasicMaterial({ map: mouthSet.first, transparent: true, depthWrite: false });

  const baseMesh = new THREE.Mesh(geo, baseMat);
  baseMesh.castShadow = true;
  const eyeMesh = new THREE.Mesh(geo, eyeMat);
  eyeMesh.position.z = 0.004;
  const mouthMesh = new THREE.Mesh(geo, mouthMat);
  mouthMesh.position.z = 0.008;

  const group = new THREE.Group();
  group.add(baseMesh, eyeMesh, mouthMesh);

  const swap = (mat, set, key) => {
    const next = set.map.get(key) || set.first;
    if (next && mat.map !== next) {
      mat.map = next;
      mat.needsUpdate = true;
    }
  };

  return {
    group,
    setPose: (pose) => swap(baseMat, baseSet, pose),
    setEyes: (eyeState) => swap(eyeMat, eyeSet, eyeState),
    setMouth: (mouthState) => swap(mouthMat, mouthSet, mouthState),
    setMoodTint(hex = "#ffffff") {
      baseMat.color.set(hex);
      eyeMat.color.set(hex);
      mouthMat.color.set(hex);
    },
    dispose() {
      geo.dispose();
      baseMat.dispose();
      eyeMat.dispose();
      mouthMat.dispose();
      for (const s of [baseSet, eyeSet, mouthSet]) {
        for (const t of s.map.values()) t.dispose();
      }
    },
  };
}

/**
 * Mount a standee (`createThreeStandee`, `createDatasetStandee`, or `createLayeredStandee`)
 * into an `sframe-scene-builder` environment at `env.stageAnchors[anchorName]` and apply `env.lightingTint`.
 */
export function mountInEnvironment(standee, env, anchorName = "center") {
  const target = standee?.group || standee?.mesh;
  const anchors = env?.stageAnchors || {};
  const pos = anchors[anchorName] || anchors.center || [0, 0, 0];
  if (target) {
    target.position.set(pos[0], pos[1], pos[2]);
    target.traverse?.((obj) => {
      if (obj.isMesh) obj.castShadow = true;
    });
    if (env?.root && target.parent !== env.root) {
      env.root.add(target);
    }
  }
  if (typeof standee?.setMoodTint === "function" && env?.lightingTint) {
    standee.setMoodTint(env.lightingTint);
  }
  return target;
}
