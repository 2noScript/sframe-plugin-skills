const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Deterministic impact screen shake decaying from an impact timestamp.
 */
export function impactShake(seconds, impactTimes, amplitude = 0.08) {
  let activeDt = 99;
  for (const t of impactTimes) {
    if (seconds >= t && seconds - t < activeDt) activeDt = seconds - t;
  }
  if (activeDt > 0.45) return [0, 0];
  const d = Math.exp(-activeDt * 11.0) * amplitude;
  return [Math.sin(seconds * 78.0) * d, Math.cos(seconds * 64.0) * d * 0.7];
}

/**
 * Create a paused GSAP battle timeline for deterministic `tl.seek(seconds)` in renderFrame.
 * Requires global `gsap` loaded from pinned CDN in `<head>`.
 */
export function createBattleTimeline(state, { gsapLib = globalThis.gsap } = {}) {
  if (!gsapLib) throw new Error("GSAP is required for battle timeline");
  const tl = gsapLib.timeline({ paused: true });
  tl.to(state, { camZ: 4.5, duration: 0.4, ease: "expo.out" }, 0);
  return tl;
}

/**
 * Look up the active single-word kinetic caption at 70-75% Y.
 * WORD_CUES: [[startSec, endSec, "WORD"], ...]
 */
export function activeWordCaption(wordCues, seconds) {
  const cue = wordCues.find(([a, b]) => seconds >= a && seconds < b);
  if (!cue) return { text: "", popScale: 1 };
  const dt = seconds - cue[0];
  const p = clamp01(dt / 0.08);
  const popScale = 1.24 - 0.24 * easeOutExpo(p);
  return { text: cue[2].toUpperCase(), popScale };
}
