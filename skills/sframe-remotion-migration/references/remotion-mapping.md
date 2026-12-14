# Map Remotion to SFrame

Resolve the output with the source project's Remotion version and effective props. Treat source expressions as the timing contract and use the original render to validate the interpretation.

| Remotion construct | SFrame representation |
| --- | --- |
| Composition and metadata | Set the SFrame scene dimensions and duration from the resolved output. Use the same rational FPS for snapshots and render. Expose inputs intended for editing as Comp parameters or placement variables. |
| `Sequence`, `Series`, `Loop`, `Freeze` | Compute each effective interval after nesting, cropping at parent boundaries, overlaps, and offsets. Put independently editable intervals on Timeline tracks. Apply repeating or frozen time inside the Comp when the behavior belongs to the shot. |
| `useCurrentFrame()` | Use Comp `renderFrame` time for the local clock. Convert ticks to source frame units with the source FPS. Subtract only nested offsets still owned by the Comp. SFrame has already applied the placement's media in-point before calling `renderFrame`. |
| `interpolate`, `interpolateColors`, `spring` | Preserve key times, easing, extrapolation, color interpolation, and spring configuration. When analytically matching the source is impractical, sample the source at its original FPS and use the resulting per-frame values for an exact-rate port. |
| Video, images, and audio | Resolve asset paths, per-clip in-points, trimmed durations, playback rates, and volume from the installed version's API. Keep independently editable sound on audio tracks and measure sync against the reference. |
| Transition overlaps and layer ordering | Preserve both clips' overlap, the frame at each boundary, and which layer draws over the other. Use an SFrame preset only if it matches the requested motion, or implement the transition inside a seekable Comp with explicitly sampled state. |
| Stateful or asynchronous rendering | Resolve data, fonts, and media before rendering each requested frame. Convert stateful effects to frame-derived values or deterministic samples. Keep a browser renderer only after verifying its actual Comp runtime and export path. |

Compute timing using the exact source FPS. Convert source frame boundaries to time using `frame_index × fps_denominator / fps_numerator` seconds. Store Timeline boundaries in integer ticks using the SFrame tick rate and determine each duration from its mapped endpoints. Evaluate each boundary in the resolved Timeline at the source FPS. Inspect the preceding and following frames where a fractional frame interval lands between integer ticks. Compute nested offsets in source frames before converting to ticks to avoid accumulated rounding. Use local Comp time for animation and scene time for placements.

Example at 30 FPS. A parent sequence starts at frame 30 and a child starts at local frame 15 for 24 frames. If the parent spans the child's whole interval, the child is visible from source frame 45 through 68. As an independent SFrame placement it starts at 180,000 ticks and lasts 96,000 ticks at 120,000 ticks per second. If it remains inside the parent Comp, use the 15-frame local offset when computing the child's animation.

Compare the first frame, each entrance and exit, the last active frame of each placement, and the first frame after it. Scrub a Comp directly to a later frame, back to an earlier one, and directly to the same later time again. Use the export worker for acceptance. Record any approximations or portions retained as rendered media. [Comp contract](../../sframe-comp/references/comp-clips.md) · [Remotion Sequence](https://www.remotion.dev/docs/sequence) · [Remotion useCurrentFrame](https://www.remotion.dev/docs/use-current-frame) · [Remotion spring](https://www.remotion.dev/docs/spring)
