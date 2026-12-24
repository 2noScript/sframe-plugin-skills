---
name: sframe-chibi-story
description: "Create hybrid animation with hand-drawn vector features, cel-shaded 2.5D or full 3D Chibi characters, rig previews and films in SFrame with Three.js and the Film SDK. Use for Chibi or Chipi, sculpted likeness, turnarounds, acting, layered sets and multi-voice scenes."
---

# Chibi in depth

For a character preview, demonstrate form and motion in a short editable Comp. For narrative work resolve `sframe skills path sframe-filmmaking --json` and obtain approval of the script and retention review before production. Resolve `comp` and `sframe-film` the same way. Follow the system face identity and integration contracts. Preserve the user's canvas and existing work. Templates supply art direction and required techniques only. Initialize a new film with `sframe comp init <id> --name "<title>" --duration-ms <ms> --json` without --template.

For a camera hook, check `sframe skills list --json`. If enabled, resolve `sframe skills path sframe-camera-hook --json` and apply its framing to the current cast.

## Hybrid animation is the default Chibi film look

Read [Hybrid animation](references/hybrid.md) before designing the actor. Combine a sculpted rig, toon shading, drawn facial features locked to the surface and a separately lit 3D set. Apply this to any cast, aspect ratio and duration. Keep individual likeness and anatomy. Respect a specific alternate material style when requested. This look works independently of the camera hook and of vertical puppet shorts.

## Choose the projection

| Request | Projection and staging | Evidence |
| --- | --- | --- |
| Chibi, Chipi, 2.5D, illustrated diorama | Start with orthographic framing. Use volumetric characters, staggered scenery, articulated depth and soft contact shadows. Use a short camera arc for parallax. A straight orthographic pan alone gives no depth parallax. | A hand passes in front of the torso, the far ear disappears on a turn, and nearer props occlude the set. |
| 3D, turnaround, orbit, character preview | Perspective camera. Model the rear and profile, including hair volume, garment thickness, elbows and shoes. Move around a target near the chest. | Show front, three-quarter, side and back, then settle on the face. |
| 2.5D to 3D in one take | Keep the same rig. Start with a distant narrow-angle perspective lens and move closer while widening the lens to preserve framing. | No scale jump or pose reset. Distinguish near-orthographic framing from true orthographic projection. |

Keep actors solid in both modes. Never use a camera-facing portrait, full-body texture, PNG pose sequence or CSS skew as a character. Reserve flat layers for typography, distant scenery or an explicit separate sticker request.

## Build the performance

1. Record the character's identifying silhouette, jaw taper, cheek position, eye spacing, nose projection, hairline and asymmetries. Compare neutral front and profile views before animating. Mark unseen details as interpretations. Chibi exaggerates head size while preserving the individual. Reject faces that differ only by clothing, hair or color.
2. Use [the actor and camera module](references/chibi-actor.js) and [rig guide](references/volume.md) for a procedural human, or supply a compatible fully modeled rig. Author a different sculpt and dress callback per actor. Separate appearance, hierarchy and timed behavior.
3. Build [the environment](references/scene-builder.md) with [scene presets](references/scene-presets.js) or a custom set. Compose foreground, action, middle distance and background. Anchor feet on the floor. Use a broad key, soft sky fill, edge light and contact shading. Avoid floating limbs and noisy highlights.
4. Give a gesture anticipation, weight transfer, contact and recovery. Lead a turn with gaze, then head, chest and hips. Delay hair and fabric. Use [camera and acting helpers](references/camera-and-acting.js) selectively. Drive every pose from source ticks and reset all animated properties on seek.
5. For speech use the enabled system dubbing skill. Measure each selected take before locking shots. Align jaw, lips, gaze, pauses and listener reactions with the performance. Use the measured end including pauses and overlaps for the Comp unless explicitly constrained. After retakes revise dependent cuts and captions. Run --timing and --delivery for finished films. For optional music and effects use the system sound skill and [recipe examples](references/sound-recipes/).

## Verify

Use the Comp import map with pinned remote Three.js and Film SDK including integrity. Keep Clip API 1, one data-film-surface and an active Film renderer. Run fingerprint, validate-comp and the Film check. Inspect the actual rendered pixels at the beginning, profile, gesture peak and return. Seek A → B → A and compare A. Verify the visible actor is selectable and a point outside misses. Check hand contacts, far-side occlusion, silhouette and framing in both preview and worker. Report any untested path. Share a requested preview via `sframe comp live <id> --json` with its complete local URL. Export only on request.
