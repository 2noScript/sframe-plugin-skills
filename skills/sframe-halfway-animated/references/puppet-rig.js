const OUTLINE = "#111111";

/**
 * Draw a 2D puppet rig (chibi 1:2–1:3 or tall ~3.5–4 heads via `torsoScale`).
 * pose: "idle" | "guard" | "dash" | "charge" | "strike" | "ko"
 * expr: "focus" | "smirk" | "shock" | "rage"
 */
export function drawChibiPuppet(ctx, {
  x,
  y,
  scale = 1,
  torsoScale = 1.0,
  facing = 1,
  pose = "idle",
  expr = "focus",
  outfit = "#2e4057",
  accent = "#e63946",
  skin = "#f5d7c4",
  hair = "#1d1d24",
  auraColor = null,
  seconds = 0,
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  if (auraColor) {
    ctx.save();
    const pulse = 1 + Math.sin(seconds * 14) * 0.08;
    ctx.scale(pulse, pulse);
    ctx.shadowColor = auraColor;
    ctx.shadowBlur = 32;
    ctx.strokeStyle = auraColor;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(0, -10, 62, 118 * torsoScale, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = OUTLINE;

  const limbAngles = {
    idle: { la: 0.4, ra: -0.4, ll: 0.15, rl: -0.15, lean: 0 },
    guard: { la: -1.1, ra: -0.6, ll: 0.35, rl: -0.25, lean: -0.08 },
    dash: { la: 1.2, ra: 1.5, ll: 0.75, rl: -0.65, lean: 0.28 },
    charge: { la: -0.8, ra: -0.9, ll: 0.4, rl: -0.4, lean: -0.12 },
    strike: { la: 1.1, ra: -1.65, ll: 0.65, rl: -0.45, lean: 0.22 },
    ko: { la: -1.9, ra: 1.7, ll: 0.9, rl: -0.8, lean: -0.55 },
  }[pose] || { la: 0.4, ra: -0.4, ll: 0.15, rl: -0.15, lean: 0 };

  ctx.rotate(limbAngles.lean);

  const legY = 42 * torsoScale;
  ctx.lineWidth = 10;
  for (const [lx, ang] of [[-14, limbAngles.ll], [14, limbAngles.rl]]) {
    ctx.save();
    ctx.translate(lx, legY);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 56 * torsoScale);
    ctx.stroke();
    ctx.restore();
  }

  for (const [ax, ang] of [[-22, limbAngles.la], [22, limbAngles.ra]]) {
    ctx.save();
    ctx.translate(ax, -16);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 52 * torsoScale);
    ctx.stroke();
    ctx.restore();
  }

  ctx.lineWidth = 6;
  ctx.fillStyle = outfit;
  ctx.beginPath();
  ctx.roundRect(-24, -28, 48, 74 * torsoScale, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.fillRect(-20, -24, 40, 12);

  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -76, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.moveTo(-48, -82);
  ctx.lineTo(-34, -126);
  ctx.lineTo(-10, -108);
  ctx.lineTo(8, -134);
  ctx.lineTo(28, -106);
  ctx.lineTo(48, -118);
  ctx.lineTo(46, -78);
  ctx.quadraticCurveTo(0, -102, -48, -82);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.lineWidth = 4;
  if (expr === "shock") {
    for (const ex of [-16, 16]) {
      ctx.beginPath();
      ctx.arc(ex, -72, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = "#b83333";
    ctx.beginPath();
    ctx.ellipse(0, -48, 9, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    for (const [ex, dir] of [[-16, -1], [16, 1]]) {
      ctx.fillStyle = OUTLINE;
      ctx.beginPath();
      ctx.arc(ex, -72, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ex - 10, expr === "rage" ? -84 + dir * 4 : -82);
      ctx.lineTo(ex + 10, expr === "rage" ? -84 - dir * 4 : -82);
      ctx.stroke();
    }
    ctx.beginPath();
    if (expr === "smirk") {
      ctx.moveTo(-8, -48);
      ctx.quadraticCurveTo(6, -44, 14, -54);
    } else {
      ctx.moveTo(-10, -50);
      ctx.lineTo(10, -50);
    }
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draw a manga-style horizontal split-panel insert over the stage.
 */
export function drawSplitPanel(ctx, width, y, height, drawContent) {
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, y - 10, width, height + 20);
  ctx.fillStyle = OUTLINE;
  ctx.fillRect(0, y - 4, width, height + 8);
  ctx.beginPath();
  ctx.rect(0, y, width, height);
  ctx.clip();
  drawContent(ctx);
  ctx.restore();
}

/**
 * Draw the #0A0E2A navy speed-line tactical cutaway with glowing white stick diagrams.
 */
export function drawNavySpeedCutaway(ctx, width, height, seconds, drawDiagrams) {
  ctx.save();
  ctx.fillStyle = "#0A0E2A";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(120, 210, 255, 0.25)";
  ctx.lineWidth = 3;
  const cx = width / 2;
  const cy = height * 0.48;
  for (let i = 0; i < 28; i += 1) {
    const ang = (i / 28) * Math.PI * 2 + seconds * 0.35;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * 140, cy + Math.sin(ang) * 140);
    ctx.lineTo(cx + Math.cos(ang) * 1200, cy + Math.sin(ang) * 1200);
    ctx.stroke();
  }

  ctx.shadowColor = "#66e3ff";
  ctx.shadowBlur = 18;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  if (drawDiagrams) drawDiagrams(ctx);
  ctx.restore();
}

/**
 * Draw a vintage #E8DEC8 Ben-Day halftone comic panel with cream mat, double borders,
 * and an optional angled red ribbon with gradient display title.
 */
export function drawHalftonePanel(ctx, x, y, w, h, drawInk, ribbonTitle = null) {
  ctx.save();
  ctx.fillStyle = "#E8DEC8";
  ctx.fillRect(x, y, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = "rgba(24, 20, 18, 0.12)";
  for (let gx = x + 12; gx < x + w; gx += 22) {
    for (let gy = y + 12; gy < y + h; gy += 22) {
      ctx.beginPath();
      ctx.arc(gx, gy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (drawInk) drawInk(ctx);
  ctx.restore();

  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 10;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 12, y + 12, w - 24, h - 24);

  if (ribbonTitle) {
    ctx.save();
    ctx.translate(x + w / 2, y + 64);
    ctx.rotate(-0.07);
    ctx.fillStyle = "#c92a2a";
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 6;
    ctx.fillRect(-w * 0.44, -34, w * 0.88, 68);
    ctx.strokeRect(-w * 0.44, -34, w * 0.88, 68);
    const tg = ctx.createLinearGradient(0, -24, 0, 24);
    tg.addColorStop(0, "#ffffff");
    tg.addColorStop(1, "#ffe082");
    ctx.fillStyle = tg;
    ctx.font = "900 36px Montserrat, Arial Black, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(ribbonTitle, 0, 2);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Draw a towering vertical energy pillar VFX with jagged silhouette + white sparkle particles.
 */
export function drawEnergyPillar(ctx, x, baseY, width, height, color, seconds) {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 44;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - width * 0.55, baseY);
  const steps = 10;
  for (let i = 1; i <= steps; i += 1) {
    const py = baseY - (i / steps) * height;
    const jitter = Math.sin(seconds * 22 + i * 2.1) * (width * 0.22);
    ctx.lineTo(x - width * 0.4 + jitter, py);
  }
  for (let i = steps; i >= 1; i -= 1) {
    const py = baseY - (i / steps) * height;
    const jitter = Math.cos(seconds * 20 + i * 1.9) * (width * 0.22);
    ctx.lineTo(x + width * 0.4 + jitter, py);
  }
  ctx.lineTo(x + width * 0.55, baseY);
  ctx.closePath();
  ctx.fill();

  // Inner white-hot core
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x - width * 0.16, baseY - height, width * 0.32, height);

  // Deterministic rising white sparkle particles
  for (let i = 0; i < 16; i += 1) {
    const frac = ((i * 0.17 + seconds * 0.9) % 1);
    const sx = x + Math.sin(i * 4.3 + seconds * 3) * (width * 0.65);
    const sy = baseY - frac * height;
    ctx.beginPath();
    ctx.arc(sx, sy, 3 + (i % 3) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draw glowing energy sphere / cyan swirl VFX.
 */
export function drawEnergyOrb(ctx, x, y, radius, color, seconds) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(seconds * 4.5);
  ctx.shadowColor = color;
  ctx.shadowBlur = 36;
  const g = ctx.createRadialGradient(0, 0, radius * 0.1, 0, 0, radius);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.55, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
