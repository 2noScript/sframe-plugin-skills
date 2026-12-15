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
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.ellipse(0, 4, 17, 21, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expr === "speakOpen" || expr === "speakHalf") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.ellipse(0, 1, 15, expr === "speakOpen" ? 18 : 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -46, 17, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, -6, 20, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }

    if (traits.glasses) {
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
