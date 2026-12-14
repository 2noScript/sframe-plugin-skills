# Papercraft in an SFrame Comp

Use this guide for techniques shared by folded-paper templates. Open the selected [template guide](comp-templates.md) for its source example, framing and motion beats. Put the finished Comp under `clips/comp/<id>/` and follow the [Comp contract](comp-clips.md) for package layout and source timing.

| Guide | Choose when |
| --- | --- |
| [Popup 2D](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/popup-2d/guidance.md) | The camera is mostly fixed and printed cutouts provide the depth. |
| [Popup 3D](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/popup-3d/guidance.md) | The camera sees the edge of the card, the joints move in depth, or the lighting changes in space. |
| [Structures](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/structures/guidance.md) | The shot centers on a particular fold or the construction of a prop. |
| [Papercraft Sports](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/papercraft-sports/guidance.md) | The story depends on visible player action, contact and motion across cuts. |

## Set the shot

1. Describe the subject, palette, paper structure, frame size, motion beats and final hold. For a narrative film, use [SFrame Story](../../sframe-story/SKILL.md) to agree on characters, sets and shot order.
2. Prove one printed piece at its intended screen size under the final light. Inspect the front, oblique edge, fold line and contact shadow before building the world.
3. Give the foreground a few strong cutouts, the middle ground the main action and printed detail, and the background larger shapes with lower contrast. Use visible gaps and overlap to separate the layers. Vary repeated pieces with stable seeded choices.
4. Reframe for the requested ratio. On a portrait frame, stage layers behind the main subject and reserve room for captions. On a wider frame, develop lateral depth as the camera moves. For Three.js, update the backing canvas and camera projection together.

For a bridge, stair or ramp, define the actual receiving surface and calculate the path against that surface. Keep a planted foot or wheel at contact height. Check that the moving camera sees only sides of a card that have been designed to be visible.

## Print, light and cut

Pick a page color, focal stock, contrast ink and shadow color. Start with a matte print, low seeded grain, and card depth near 2% of piece height. Use a narrow highlight on the cuts facing the key and keep contact shadows tight. Try a key to fill ratio near 3:1 and, for a tabletop scene, a vertical field of view of 25–35°. Treat these as starting values and review them at the final framing.

| Symptom | Adjust |
| --- | --- |
| Plastic or foam | Reduce specular highlights and card depth. |
| Flat illustration | Give important pieces visible side faces, printed overlaps and contact shadows. |
| Floating cutouts | Bring the hinge and shadow back to the support plane. |
| Muddy movement | Reduce grain contrast, simplify distant marks and increase space between layers. |

Use `paperSheet` for seeded stock and `printCard` to cache an outline and its print in `mount`. Keep the baseline at y = 0 for a 3D card and convert y-up shapes at the Canvas drawing boundary. Print broad colors first with `print.layer`, then add distinctive ink with `print.draw` or `print.marks`. Reserve `print.glow` for light sources such as windows. Read typography at export size, preserve its counters and watch for poor contrast at the darkest point of a lighting change.

For imagery used as a cutout, use an isolated silhouette with clean alpha and sufficient resolution for the nearest camera. Compare hard edges and narrow holes on both dark and pale paper. Match printed shading to the scene's key, or separate existing shadows from the artwork. Decode the local asset in `mount` before drawing it with Canvas or wrapping it in a 3D `imageCard`.

## Build the joints

Put the fold axis on the edge that stays attached. Use a parent group for scene placement and a child pivot for rotation. A single flap shares one baseline. A paired V-fold shares progress so the crease stays aligned. A slotted cross needs a readable side silhouette. A folded box or room benefits from separate wall and roof phases. Check mid-fold and endpoint poses from every camera angle the viewer will see.

Derive parent progress from source ticks and pass it to `hinge.reset(progress)`. Evaluate independent joints from their own intervals. When two sheets intersect, replay the same poses and change the pivot, clearance or movement order. For particular prop shapes and joints, use the [Structures guide](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/structures/guidance.md#8-implementation).

## Choreograph the shot

| Layer | What to plan |
| --- | --- |
| Scene and camera | Choose an opening and ending composition. Bring attention to a new element with a fold, a light or a camera move. Near, middle and far layers shift by different amounts. |
| Character | Animate gaze, weight and limbs independently. Stage preparation, action and reaction. Keep the supporting foot planted and trigger the listener's reaction to the line or action. |
| Props and effects | Attach carried props to the grip until release. Give released objects their own motion path and time dust, flags, lights and shadows to the event. |
| Audio | Place rustle at the fold start, contact at the settle point and a brief flutter at a rapid page turn. Place sound inside the Comp if it should follow its trim. Use a separate Timeline audio clip for independent edits. |

Work from `timeTicks`. Compute each phase from its start and duration. Use a closed-form spring or precomputed samples for overshoot, with limits that respect the clearance of the parts. Seed texture, weather and particles by stable IDs so direct seek and a fresh worker produce the same pose. Cache static artwork and keep mutable state inside each placement.

For conversations, [stage dialogue and reactions](../../sframe-story/references/shots-and-assembly.md#stage-and-animate-a-conversation) as distinct timed actions. Use the [caption templates](comp-templates.md#caption-templates) for visible text and the [media guide](../../sframe-media/SKILL.md#generate-narration-in-editor) for narration.

## Connect adjacent shots

For each cut, record the outgoing action or look, the incoming pose and camera, and any sound that carries across. If action continues, match the subject's position, speed, direction and grip. Start the new shot in motion when appropriate. Preserve eye lines during dialogue and consider cutting to the listener while the line finishes.

Play at least one second on each side of the cut at normal speed with audio. Check for duplicated holds, jumps in pose or camera speed, and gaps in action or sound. Shorten an idle hold if it weakens the beat. Use room tone, a trailing line, or an incoming sound when it helps bridge the change. Drive any fold, wipe or blend from Comp source time. Replay after each fix and inspect the frames immediately before and after the seam.

## Check the finished Comp

- Review silhouette, grain, cut edges and paper thickness at the output size. Check close angles, moving shadows and the readability of titles and captions.
- Inspect opening, contact, movement peaks, and final hold. Watch consecutive shots to catch repeated staging and unreadable reactions.
- Compare direct seek, A → B → A, and two simultaneous placements. Trim into the action and check the first visible frame and corresponding sound.
- Use [Comp acceptance checks](comp-clips.md#acceptance-checks) and [MCP capture](../../sframe-edit/references/mcp-capture.md) to compare actual Wry Preview and worker frames. Exercise any shadow, filter, readback or postprocess used by the shot at the affected tick.

Load PaperKit and Three.js from the CDN at the pinned revisions declared in the sample HTML. Reuse the same dependency URLs and integrity values across paper scenes. Canvas 2D imports PaperKit 2D. The 3D module imports PaperKit 2D, Paper Motion and Three.js, so register all four dependencies plus the Three.js core module in the import map. [Popup 2D import map](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/popup-2d/preview/index.html) · [Popup 3D import map](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/popup-3d/preview/index.html)
