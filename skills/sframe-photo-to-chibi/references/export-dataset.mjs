import {
  createPhotoChibiTexture,
  createBasePoseTexture,
  createEyeLayerTexture,
  createMouthLayerTexture,
} from "./three-chibi-standee.js";

export const DATASET_EXPRESSIONS = [
  "neutral",
  "happy",
  "speaking_open",
  "shock",
  "panic",
  "smug",
  "annoyed",
  "blush",
  "sad",
];

export const DATASET_POSES = [
  "idle",
  "wave",
  "point",
  "hands_up",
  "hips",
  "think",
  "run",
];

export const LAYER_EYES = [
  "open_neutral",
  "happy_arc",
  "shock_wide",
  "panic_wavy",
  "smug_half",
  "annoyed_glare",
  "sad_droop",
  "blink_half",
  "blink_closed",
];

export const LAYER_MOUTHS = [
  "closed",
  "half",
  "open_wide",
  "round_u",
  "grin",
  "pout",
  "wavy_panic",
  "frown",
];

/**
 * Programmatically render all 9 expressions x 7 poses = 63 transparent RGBA PNG sprites
 * and a `dataset.json` manifest from `photo-traits.json`.
 */
export function renderDatasetFromTraits(traits) {
  const items = [];
  for (const expr of DATASET_EXPRESSIONS) {
    for (const pose of DATASET_POSES) {
      const tex = createPhotoChibiTexture(traits, { expr, pose });
      const canvas = tex.image;
      const key = `${expr}_${pose}`;
      items.push({
        key,
        expression: expr,
        pose,
        file: `${key}.png`,
        width: canvas.width,
        height: canvas.height,
        dataUrl: canvas.toDataURL("image/png"),
      });
      tex.dispose();
    }
  }

  const manifest = {
    traits,
    expressions: DATASET_EXPRESSIONS,
    poses: DATASET_POSES,
    count: items.length,
    items: items.map(({ dataUrl, ...meta }) => meta),
  };

  return { manifest, items };
}

/**
 * Programmatically render the universal 3-layer chibi dataset:
 * base/ (7 poses, blank head), eyes/ (9 states), mouths/ (8 visemes/emotions) + dataset.json.
 */
export function renderLayeredDatasetFromTraits(traits) {
  const exportList = (keys, makeTex, folder) =>
    keys.map((key) => {
      const tex = makeTex(key);
      const canvas = tex.image;
      const entry = {
        key,
        file: `${folder}/${key}.png`,
        width: canvas.width,
        height: canvas.height,
        dataUrl: canvas.toDataURL("image/png"),
      };
      tex.dispose();
      return entry;
    });

  const base = exportList(DATASET_POSES, (p) => createBasePoseTexture(traits, p), "base");
  const eyes = exportList(LAYER_EYES, (e) => createEyeLayerTexture(traits, e), "eyes");
  const mouths = exportList(LAYER_MOUTHS, (m) => createMouthLayerTexture(traits, m), "mouths");

  const stripData = (arr) => arr.map(({ dataUrl, ...meta }) => meta);
  const manifest = {
    traits,
    mode: "3-layer",
    layers: {
      base: stripData(base),
      eyes: stripData(eyes),
      mouths: stripData(mouths),
    },
    counts: { base: base.length, eyes: eyes.length, mouths: mouths.length },
  };

  return { manifest, base, eyes, mouths };
}
