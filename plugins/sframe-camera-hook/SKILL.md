---
name: sframe-camera-hook
description: "Direct attention in the first seconds of an SFrame animation with an extreme close-up, rapid pull-back reveal and reaction cut. Use for camera hook, hook camera, mở đầu cuốn hút, đặc tả rồi kéo lùi or a punch-in on a reaction. Works with any cast, rig, visual style and aspect ratio in 2D, 2.5D or 3D."
---

# Camera hook

Start on an expressive detail already in motion. Pull back to reveal why it matters. Cut in when the viewer can read a change. Keep the user's cast, art direction, setting and renderer. The camera follows the performance. Never require a specific character, animal, costume, humanoid skeleton, pose or number of actors.

For a plan, return a shot table only. For a Comp, resolve enabled guides through `sframe skills list --json` and `sframe skills path <name> --json`. Apply `comp` and `sframe-film` for animated films. Follow `sframe-filmmaking` for narrative approval and measured speech. Preserve existing edits outside the requested interval. Leave the actor design to the selected style guide.

## Plan from the action

Write the visual question, the missing context and the reaction in one sentence. Identify real scene objects and their moving landmarks. For each shot record source ticks, visible anchors, intended screen position, framing, camera movement and the exact cue for the cut. Use the scene's own units and frame rate.

| Beat | Example seconds | Direction |
| --- | --- | --- |
| Detail | 0–0.58 | Fill the frame with the smallest readable signal. Start on a clear silhouette or gaze. Allow peripheral cropping. Keep the clue intact. |
| Reveal | 0.58–2.14 | Ease into a fast pull-back. Travel sideways only if it reveals useful context. Leave space toward the cause or direction of motion. |
| Read | 2.14–2.46 | Settle long enough to recognize the relationship. Keep some movement in the subject. |
| Reaction | 2.46–4.24 | Cut directly to an altered expression or mechanism. Match the screen direction. Let a short drift follow the reaction. |
| Release | From 4.24 | Return to a readable action shot. Keep both sides of contact visible. Hand off to the next planned shot. |

These times describe one ten-second study. Move cuts to the actual gesture, word, pause or impact. For dialogue measure selected takes before locking the camera. Recompute after retakes. Avoid replaying this sequence mechanically in every scene.

| Cast | Detail → reveal → reaction |
| --- | --- |
| One person | Fingers tremble → unopened envelope → eyes stop scanning |
| Two unequal sizes | Small paw on a glove → show the distance to the owner → fingers curl gently |
| Bird or fish | Wingtip or fin catches light → current changes → body banks |
| Faceless machine | Status light flickers → empty charging dock → antenna droops |
| Crowd | One synchronized footfall → reveal the formation → isolate the one who stopped |

## Frame and verify

- Sample the pose first. Take bounds of the named detail, then the relevant group. Use artist-authored anchors when necessary. For moving targets sample extrema and use a stable envelope or planned tracking path. Avoid zoom jitter from measuring a blink every frame.
- Recompose for the actual viewport. In portrait, stagger large subjects in depth or separate faces into reaction shots. If the reveal loses the clue, stage closer or split the shot. Keep captions clear.
- Use [the optional framing helper](references/framing.js) for planar fits and [camera setup](references/camera.md) for integration. Compute from absolute ticks. Avoid frame-count integration, random shake, automatic flashes and easing across a hard cut.
- Check frame zero, peak pull-back speed, the settled reveal, both sides of each cut, contact and release. Check sequential playback and seek A → B → A with SFrame. Verify that faces, limbs and props do not intersect by accident, the clue remains legible at thumbnail size and the reaction changes what the viewer knows. Review muted first, then with the approved audio. Report actual checks and remaining limits.
