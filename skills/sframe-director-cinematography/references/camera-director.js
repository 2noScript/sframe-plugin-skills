export const SHOT_PRESETS = {
  Wide: { dx: 0, dy: 2.2, dz: 5.4, tilt: 0 },
  OTS: { dx: -0.75, dy: 1.55, dz: 2.8, tilt: 0.03 },
  CU: { dx: 0, dy: 1.45, dz: 2.15, tilt: 0 },
  ECU: { dx: 0, dy: 1.38, dz: 1.55, tilt: -0.05 },
  LowAngle: { dx: 0.25, dy: 1.15, dz: 2.6, tilt: 0.06 },
  DutchTilt: { dx: -0.25, dy: 1.5, dz: 2.4, tilt: -0.12 },
};

export const MOOD_LIGHTS = {
  daylight: { bg: "#d9c27a", keyColor: "#fff1cf", keyInt: 2.15, hemiSky: "#fff7e2", hemiGround: "#6e4629", hemiInt: 1.55 },
  twilight: { bg: "#2b2648", keyColor: "#ffe6c7", keyInt: 2.0, hemiSky: "#8b78b8", hemiGround: "#2c2438", hemiInt: 1.35 },
  night_lantern: { bg: "#1d2742", keyColor: "#ffdca8", keyInt: 1.05, hemiSky: "#4c6294", hemiGround: "#151a2b", hemiInt: 0.85 },
  dream_crimson: { bg: "#e8ddc0", keyColor: "#ffe4b8", keyInt: 2.1, hemiSky: "#fff0d8", hemiGround: "#7d4536", hemiInt: 1.45 },
  battle_neon: { bg: "#1d2638", keyColor: "#e6f2ff", keyInt: 2.1, hemiSky: "#8cb3d9", hemiGround: "#242936", hemiInt: 1.35 },
};

export function applyMoodLighting(scene, keyLight, hemiLight, moodName = "daylight") {
  const m = MOOD_LIGHTS[moodName] || MOOD_LIGHTS.daylight;
  if (scene.background?.set) scene.background.set(m.bg);
  keyLight.color.set(m.keyColor);
  keyLight.intensity = m.keyInt;
  hemiLight.color.set(m.hemiSky);
  hemiLight.groundColor.set(m.hemiGround);
  hemiLight.intensity = m.hemiInt;
}

/**
 * Build a deterministic paused GSAP timeline from shot-list.json entries.
 * Supports hardCut, whipPan, matchCut, and smooth dolly transitions.
 */
export function buildDirectorTimeline(camState, shots, { gsapLib = globalThis.gsap } = {}) {
  if (!gsapLib) throw new Error("GSAP is required for director timeline");
  const tl = gsapLib.timeline({ paused: true });

  for (const shot of shots) {
    const preset = SHOT_PRESETS[shot.framing] || SHOT_PRESETS.Wide;
    const tx = shot.target?.x ?? 0;
    const ty = shot.target?.y ?? 1.1;
    const tz = shot.target?.z ?? 0;
    const tilt = shot.tilt_rad ?? preset.tilt;
    const goal = {
      x: tx + preset.dx,
      y: ty + (preset.dy - 1.1),
      z: tz + preset.dz,
      lookX: tx,
      lookY: ty,
      lookZ: tz,
      tilt,
    };

    if (shot.transition === "whipPan") {
      tl.to(camState, { ...goal, duration: 0.18, ease: "expo.out" }, shot.start_s);
    } else if (shot.transition === "matchCut" || shot.transition === "hardCut") {
      tl.set(camState, goal, shot.start_s);
    } else {
      const dur = Math.max(0.25, (shot.end_s - shot.start_s) * 0.85);
      tl.to(camState, { ...goal, duration: dur, ease: "power2.inOut" }, shot.start_s);
    }
  }
  return tl;
}
