# Review rendered story frames

Review the Comp that will be delivered, using the current source revision. Read the approved look and the expected state for each mark in the [production brief](production-brief.md).

1. Capture the opening and last visible frame of each important shot, with at least one frame during the action. Capture immediately before and after contact, a prop handoff, a score change or a hard cut when that boundary matters. Keep a few evenly spaced frames for a general scan of the whole film.
2. For a source preview use `sframe_preview_capture_source`. For the placement with its other tracks use `sframe_preview_capture_frames`. Organize the returned PNGs in order with the shot ID and tick visible in the review record. Each MCP capture accepts up to 10 ticks. Use CLI snapshot for a saved project. Resolve the system `sframe-edit` skill with `sframe skills path sframe-edit --json`, then read its `references/mcp-capture.md` for capture commands and clocks.
3. Inspect the rendered images. Use the checklist below and any checks in the chosen style guide. Play the affected seconds for motion and sound checks. A still confirms a pose, framing or text state. A pair of frames checks a change; playback helps check rhythm and voice sync.
4. Record each issue by shot ID, tick or range, expected state and observed state. Fix the affected asset, shot or audio cue and capture those same ticks plus the adjacent cut or action boundary. Check any other shot that reuses a changed asset. Mark an issue resolved after comparing the new captures.
5. Seek to a marked frame, jump to a different scene, then return. Compare the repeated frame. Check representative shots in Wry Preview and the export worker. Report checks with missing evidence as pending.

| Check | What to look for |
| --- | --- |
| Camera and layout | The important face, gesture, prop and text fit the intended safe area. The camera reveals the point of contact. |
| Continuity | The position, facing, costume and prop ownership carry across cuts as planned. A change of time or place reads clearly. |
| Transitions at playback speed | Play at least one second on both sides with audio. Check that motion, gaze or sound carries the transition. Flag a jump in an ongoing action or two inactive holds that leave a gap around the cut. Replay the same transition after correcting it. Resolve the system `comp` skill and its `references/papercraft.md` for paper transitions. |
| Motion | A ball starts moving at contact. A held object follows the hand. Two or more sampled poses show the required action. |
| Variety across cuts | Watch adjacent scenes in order. Their actions, poses, framing and pacing should reflect different story beats. Flag repeated staging with only title, color or costume changes. Check that groups react at different moments where the scene calls for it. |
| Effects and holds | Each effect starts and ends at the intended cue. It supports the primary gesture or reveal and leaves the important action readable. Holds give reactions time to land. |
| Legibility | Captions and score text are readable with Vietnamese accents, wrap within their bounds and clear the action. |
| Style | Materials, silhouette, color contrast and lighting agree with the approved guide. |
| Speech and sound | Listen at the actual playback speed. Each cue uses its assigned SFrame voice and follows the action or subtitle. Pauses, effects and overlaps serve the scene. |
| Conversation | Play a complete exchange with sound. Check that viewers can identify who is speaking, mouth shapes follow the audible line, mouths settle during pauses, and the listener responds at the intended beat. Check the same exchange after a seek. Report approximate mouth timing or pending casting explicitly. |

Example issue: `yard-pass` at tick 360000, expected the left foot to touch a stationary ball, observed the ball already rolling. Move the ball's roll onset to the contact cue, then recapture the tick just before contact, contact itself and separation.
