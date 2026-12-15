import * as THREE from "three";

const INK = "#3b2a26";
const CREAM = "#fdf2df";
const SKIN = "#ece7f0";

function toTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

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

function drawArm(ctx, pass, x, y, angle, shirt, handColor = SKIN) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.roundRect(-15, 0, 30, 68, 15);
  strokeAndFill(ctx, pass, shirt, 7);
  ctx.beginPath();
  ctx.arc(0, 70, 16, 0, Math.PI * 2);
  strokeAndFill(ctx, pass, handColor, 7);
  ctx.restore();
}

/**
 * Create a 2D paper-cutout chibi standee texture (512x640) for Three.js.
 * expr: neutral | happy | shock | panic | smug | annoyed | scheming | blush | worried
 *       | speakClosed | speakHalf | speakOpen | speakGrin
 * pose: idle | point | handsUp | hips | think | wave | run
 * hair: flaps | boy | bun
 */
export function createChibiTexture({
  expr = "happy",
  pose = "idle",
  hair = "flaps",
  glasses = false,
  shirt = "#eae5ee",
  headband = null,
}) {
  const w = 512;
  const h = 640;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  const drawBody = (pass) => {
    ctx.save();
    ctx.translate(w / 2, h * 0.56);

    if (pose === "run") {
      for (const [lx, ly, rot] of [[-34, 178, 0.45], [34, 172, -0.65]]) {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.roundRect(-16, 0, 32, 38, 12);
        strokeAndFill(ctx, pass, "#473733", 7);
        ctx.restore();
      }
    } else if (pose === "handsUp") {
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.translate(dir * 42, 176);
        ctx.rotate(dir * -0.32);
        ctx.beginPath();
        ctx.roundRect(-16, 0, 32, 36, 12);
        strokeAndFill(ctx, pass, "#473733", 7);
        ctx.restore();
      }
    } else {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.roundRect(dir * 34 - 16, 178, 32, 36, 12);
        strokeAndFill(ctx, pass, "#473733", 7);
      }
    }

    const arms = {
      handsUp: [-2.45, 2.45],
      wave: [-2.15, 2.15],
      point: [0.35, -1.65],
      hips: [0.72, -0.72],
      think: [0.35, 2.65],
      run: [0.95, -1.15],
      idle: [0.28, -0.28],
    }[pose] || [0.28, -0.28];
    drawArm(ctx, pass, -64, 76, arms[0], shirt);
    drawArm(ctx, pass, pose === "think" ? 56 : 64, 76, arms[1], shirt);

    ctx.beginPath();
    ctx.moveTo(-64, 52);
    ctx.quadraticCurveTo(-84, 145, -88, 192);
    ctx.lineTo(88, 192);
    ctx.quadraticCurveTo(84, 145, 64, 52);
    ctx.closePath();
    strokeAndFill(ctx, pass, shirt, 8);

    if (hair === "flaps" || hair === "bun") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.roundRect(dir * 102 - 22, -112, 44, 152, 16);
        strokeAndFill(ctx, pass, INK, 7);
      }
    }
    if (hair === "bun") {
      ctx.beginPath();
      ctx.arc(0, -184, 42, 0, Math.PI * 2);
      strokeAndFill(ctx, pass, INK, 7);
    }

    ctx.beginPath();
    ctx.roundRect(-108, -158, 216, 206, 68);
    strokeAndFill(ctx, pass, SKIN, 9);

    ctx.beginPath();
    ctx.moveTo(-108, -76);
    ctx.bezierCurveTo(-112, -168, 112, -168, 108, -76);
    ctx.quadraticCurveTo(60, -112, 0, -106);
    ctx.quadraticCurveTo(-60, -112, -108, -76);
    ctx.closePath();
    strokeAndFill(ctx, pass, INK, 7);

    if (hair === "boy") {
      ctx.beginPath();
      ctx.moveTo(-4, -154);
      ctx.quadraticCurveTo(-18, -196, 22, -178);
      ctx.quadraticCurveTo(6, -162, 12, -154);
      ctx.closePath();
      strokeAndFill(ctx, pass, INK, 6);
    }
    if (headband) {
      ctx.beginPath();
      ctx.roundRect(-94, -138, 188, 30, 14);
      strokeAndFill(ctx, pass, headband, 7);
    }

    if (pass !== "art") {
      ctx.restore();
      return;
    }

    ctx.fillStyle = INK;
    for (const by of [104, 134]) {
      ctx.beginPath();
      ctx.arc(0, by, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = expr === "blush" ? "rgba(236, 98, 118, 0.56)" : "rgba(228, 128, 132, 0.32)";
    ctx.beginPath();
    ctx.ellipse(-68, -24, expr === "blush" ? 22 : 18, expr === "blush" ? 11 : 9, 0, 0, Math.PI * 2);
    ctx.ellipse(68, -24, expr === "blush" ? 22 : 18, expr === "blush" ? 11 : 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";

    if (expr === "shock" || expr === "panic") {
      for (const dir of [-1, 1]) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        if (expr === "panic") {
          ctx.beginPath();
          ctx.arc(dir * 42, -52, 11, 0, Math.PI * 1.6);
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
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.ellipse(0, 4, 18, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expr === "speakClosed" || expr === "speakHalf" || expr === "speakOpen" || expr === "speakGrin") {
      for (const dir of [-1, 1]) {
        if (expr === "speakGrin") {
          ctx.beginPath();
          ctx.arc(dir * 42, -46, 17, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(dir * 42, -52, 11, 0, Math.PI * 2);
          ctx.fill();
        }
        const browY = expr === "speakOpen" ? -84 : -78;
        ctx.beginPath();
        ctx.moveTo(dir * 24, browY);
        ctx.lineTo(dir * 58, browY - 4);
        ctx.stroke();
      }
      if (expr === "speakClosed") {
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(14, 0);
        ctx.stroke();
      } else if (expr === "speakHalf" || expr === "speakOpen") {
        ctx.fillStyle = "#b84545";
        ctx.beginPath();
        ctx.ellipse(0, 1, 15, expr === "speakOpen" ? 18 : 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = "#944242";
        ctx.beginPath();
        ctx.arc(0, -4, 21, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (expr === "happy" || expr === "blush") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -46, 18, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
      ctx.fillStyle = "#944242";
      ctx.beginPath();
      ctx.arc(0, -6, 22, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, -10, 18, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    if (glasses) {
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

  drawBody("rim");
  drawBody("border");
  drawBody("art");
  return toTexture(c);
}

/**
 * Create a pop-out emotion icon standee texture: "exclaim" | "sweat" | "stress" | "sparkle"
 */
export function createEmotionIconTexture(kind) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.translate(128, 128);

  const drawSparkle = (pass) => {
    const star = (x, y, r) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.closePath();
      strokeAndFill(ctx, pass, "#ffd54f", 6);
    };
    star(-22, -16, 46);
    star(38, 30, 28);
  };

  const drawSweat = (pass) => {
    ctx.beginPath();
    ctx.moveTo(0, -76);
    ctx.bezierCurveTo(48, -10, 52, 68, 0, 74);
    ctx.bezierCurveTo(-52, 68, -48, -10, 0, -76);
    ctx.closePath();
    strokeAndFill(ctx, pass, "#7cc8f5", 7);
  };

  const drawExclaim = (pass) => {
    ctx.beginPath();
    ctx.roundRect(-22, -76, 44, 92, 12);
    strokeAndFill(ctx, pass, "#e53935", 7);
    ctx.beginPath();
    ctx.arc(0, 48, 20, 0, Math.PI * 2);
    strokeAndFill(ctx, pass, "#e53935", 7);
  };

  const fn = { sparkle: drawSparkle, sweat: drawSweat, exclaim: drawExclaim }[kind] || drawExclaim;
  fn("rim");
  fn("border");
  fn("art");
  return toTexture(c);
}
