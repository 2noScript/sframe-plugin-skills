const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOut = (t) => t * t * (3 - 2 * t);
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Deterministic spring squash-and-stretch overshoot whenever a beat/expression swaps.
 */
export function squashPop(seconds, beatTimes) {
  let activeDt = 99;
  for (const bt of beatTimes) {
    if (seconds >= bt && seconds - bt < activeDt) activeDt = seconds - bt;
  }
  if (activeDt > 0.6) return [1, 1];
  const wave = Math.exp(-activeDt * 7.5) * Math.cos(activeDt * 24.0) * 0.22;
  return [1 - wave * 0.65, 1 + wave];
}

/**
 * 8 Hz deterministic mouth-cycle index (0..3) and syllable bobbing offset.
 */
export function speakingState(seconds, isSpeaking) {
  if (!isSpeaking) return { mouthKey: null, bobY: 0 };
  const idx = Math.floor(seconds * 8.0) % 4;
  return {
    mouthKey: `speak${idx}`,
    bobY: Math.abs(Math.sin(seconds * 14.0)) * 0.045,
  };
}

/**
 * Deterministic idle blink window (~0.12s every 3.2s, offset per character).
 */
export function isBlinking(seconds, offset = 0) {
  const phase = (seconds + offset) % 3.2;
  return phase >= 3.08;
}

/**
 * Crisp 0.12s scene transition stinger factor (0 -> 1 -> 0) around a cut timestamp.
 */
export function transitionFlash(seconds, cutTimes, halfDur = 0.07) {
  for (const ct of cutTimes) {
    const dt = Math.abs(seconds - ct);
    if (dt < halfDur) return 1 - dt / halfDur;
  }
  return 0;
}

/**
 * Deterministic shock punch-in camera helper with micro-shake and Dutch tilt.
 */
export function applyPunchInCamera(camera, seconds, beatStart, fromPos, toPos, lookTarget, tiltRad = -0.12) {
  const p = easeOutBack(clamp01((seconds - beatStart) / 0.32));
  const shake = Math.sin(seconds * 52.0) * 0.032 * Math.exp(-(seconds - beatStart) * 1.8);
  camera.position.set(
    lerp(fromPos[0], toPos[0], p) + shake,
    lerp(fromPos[1], toPos[1], p) + shake * 0.5,
    lerp(fromPos[2], toPos[2], p)
  );
  camera.lookAt(lookTarget[0], lookTarget[1], lookTarget[2]);
  camera.rotation.z += lerp(0, tiltRad, easeInOut(p));
}
