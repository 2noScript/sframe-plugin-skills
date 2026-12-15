export const DURATION_S = 60;

// 3-act battle & cutaway pacing
export const ACTS = {
  setupStart: 0.0,       // 0-15%: Hook & faceoff
  escalationStart: 9.0,  // 15-80%: Exchanges, split-panels & cutaways
  finisherStart: 48.0,   // 80-100%: Finisher & debate hook
};

// Cutaway windows: [startSec, endSec, mode] ("navy_speed" | "halftone" | "split_eye")
export const CUTAWAYS = [
  [14.0, 19.5, "navy_speed"],
  [26.0, 31.0, "split_eye"],
  [36.0, 41.5, "halftone"],
];

// Single-word kinetic captions: [startSec, endSec, word]
export const WORD_CUES = [
  [0.25, 0.55, "WHY"],
  [0.55, 0.90, "COULD"],
  [0.90, 1.35, "NOBODY"],
  [1.35, 1.85, "TOUCH"],
  [1.85, 2.40, "INFINITY?"],
];
