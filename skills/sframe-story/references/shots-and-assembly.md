# Shots, timing and assembly

## Build each scene from its start and end frames

1. Bring the reviewed characters, props and set into the scene by asset ID. Set the camera and stage a start frame that shows the initial situation.
2. Stage an end frame that shows what changed. Record character positions and poses, prop ownership and contact, camera framing and lighting for both endpoints. Render the frames from the actual scene code so they can be reviewed.
3. Add intermediate key poses when a gesture, contact, change of direction or camera cut matters. For a bowl handoff, stage the giver holding it, both hands meeting and the receiver holding it. Change the prop's attachment at the contact cue and give the reaction time to read.
4. Animate the character parts, props and camera from the scene's cues using Comp source time. A scene can contain several shots. Give each shot its own endpoints when it needs staging or timing separate from the rest of the scene.
5. Review the scene at its start, action peaks and end. Repeat for the remaining scenes. Sequence them in the film's Comp with the intended cuts, audio and pauses. Keep asset state continuous across adjacent scenes when the story calls for it. Set the next scene's initial state explicitly when the story jumps in time or place.

Start and end frames are rendered views of editable scene states. Store those states and the cues that connect them so the Comp can render directly at any time.

## Plan visual variety across scenes

Give each scene a visible change that carries part of the story. Write what the audience sees happen, what they should look at and what the next shot adds. When consecutive scenes share a set, change the action, point of view or spatial arrangement to suit the new beat. A wardrobe swap, new caption or new palette alone leaves the same staging in place.

| Element | How to vary it |
| --- | --- |
| Character | Preserve identity across shots. Change weight, gaze, gesture and expression to match the action or reaction. Give secondary characters their own timing and poses, especially in groups. Use joints and prop contact for actions that need them. |
| Set and framing | Establish a place in a wide shot, move closer for a decision or interaction, and use inserts when a detail carries the story. For a new location, design recognizable features and an arrangement of foreground, action area and background that suits what happens there. |
| Movement and rhythm | Stage preparation, action and recovery with different speeds and holds. Choose camera movement or a purposeful cut when attention shifts. Play consecutive scenes to catch reused walk cycles, camera moves and identical shot lengths that create a monotonous sequence. |
| Effects | Tie an effect to a cue and specify when it enters and ends. Choose effects that support the beat, such as dust at foot contact, a shadow changing as a page opens, or confetti after a win. Give quiet and dramatic scenes different treatments. |

For a sports film, open on a wide dirt pitch, cut close to a boot scuffing the ground, then follow the ball's first touch. At a loss, hold a quieter reaction shot. At a win, reveal the team in staggered motion, cut to a hand gripping the trophy, then widen as the crowd reacts. Keep the character rig reusable and write separate poses, timing and camera cues for each action.

Choose where the film can hold still so the viewer can read a reaction or take in a result. Animate lighting, effects and camera from source time so the same tick still produces the same frame after seeking.

## Turn the script and assets into a timed shot sheet

A story scene is a dramatic unit in one place, time or situation. A shot is an uninterrupted camera view within that scene. In SFrame, a **Scene** is a Timeline tab. When producing a single film, assemble its story scenes and shots in one Comp Clip with internal cues. When the user requests independently editable scenes or shots, author separate Comp Clips and place them on the specified Timeline.

Break the script at changes of action, attention, point of view, place or time. Give each shot a job and a readable pose at the cut. Use a wide shot when the audience needs geography, a medium shot for a gesture or conversation, and a close-up when a hand, object or reaction carries the information. Use held shots when the moment needs time to land. Choose the shot count from the story and pacing.

| Field | What to record |
| --- | --- |
| Identity | `scene_id`, `shot_id`, source story beat, and the approved `id` for each character, prop and set. These are planning IDs. The project manifest and MCP keep their published schemas. |
| Staging | Camera framing and movement, positions and facing directions, entry or initial pose, visible action and contact, reaction or settled pose, and exit. Record the prop and character states the next shot inherits. |
| Audio | Speaker or narration cue, measured waveform duration, source offset when trimmed, subtitle interval, and sound events attached to visible actions. Mark a planned silence or overlap explicitly. |
| Time | Intended start and end, source tick positions if needed, visible action markers, and any overlap with another shot. Record project placement and Comp-local timing on separate columns when they differ. |

**Example.** In `scene-workshop` the apprentice moves `prop-cup` during `beat-02`. `shot-valve` starts on a stable grip of the valve and ends on the turn. `shot-waterline` cuts to the cup as the next drop lands. Preserve the drip across the cut. Use the actual audio duration and the visible contact to time the shots.

## Align the voice, action and captions

Generate each synthesized dialogue line and narration cue separately through SFrame, or use the recording supplied for that speaker. Resolve the system `sframe-media` skill with `sframe skills path sframe-media --json`; it describes the SFrame tool calls, profile selection and language support. Keep the speaker ID, cue ID and profile connected to each result. Measure the actual line duration before locking the edit. Place each line as its own timed audio cue in the Comp and align the caption and character reaction or mouth pose to it. Use separate audio placements when the user needs to edit the voices in Timeline independently. Keep music and effects under dialogue and check that intended overlaps remain intelligible.

Use the original script and exact audio cue boundaries when the audio was generated from separate script segments. Obtain finer timings from reliable alignment or a playback check when word-level synchronization matters. Editor MCP can insert known caption cues. Resolve the system `sframe-edit` skill with `sframe skills path sframe-edit --json`, then read its `references/editor-mcp.md` for live caption placement. Use Comp-local cues for media that should follow that Comp and separate placements for audio or captions the user needs to edit independently.

Honor the requested runtime. Budget space for action, holds and the ending as well as spoken lines. Recut an overlong passage or revise its script to fit. Use 120,000 ticks per second for Timeline placement and calculate adjacent boundaries from the same clock. Reconcile the shot sheet with the final audio and Timeline after edits.

## Stage and animate a conversation

1. Establish who is talking to whom and their screen direction. Stage a two-shot when their relationship matters. Cut to the listener when the reaction is the beat. Preserve eyelines across cuts and let an utterance continue over a reaction shot when appropriate.
2. Audition the actual SFrame voices as an exchange. Generate each turn with its assigned profile and listen for names, delivery, timing and differences between speakers. Use measured audio boundaries for entrances, replies and pauses.
3. Build independent mouth, head and eye controls for speaking characters. Use the approved paper style to choose the needed shapes, such as closed, open, wide or rounded. Map mouth changes to syllable or phoneme timing from audio alignment when available. Otherwise mark key mouth cues by listening, and describe the result as approximate lip sync. In `renderFrame({ timeTicks, params })`, sample only the marked cues for each speaking character and restore the resting mouth between turns.
4. Give the listener independent gaze, breath, posture or a gesture timed to what they hear. Put captions on the actual spoken intervals, and make speaker identity clear when two voices share a shot or one is off screen. Play the whole exchange and check the last syllable, the pause and the first sound of the reply.

Example: when Thị Nở offers the bowl, she speaks while looking at Chí. Chí looks down at the bowl and reaches for it during her line. His mouth stays at rest until he answers. Each turn uses its own SFrame voice cue and each hand, eye and mouth action has its own source-time mark.

## Assemble the film

Resolve the system `comp` skill with `sframe skills path comp --json`, then read its `references/comp-clips.md` for packaging, local media and deterministic `renderFrame` timing. Stamp and validate each completed package. Keep the shot sheet accessible with the project so another agent can find the visual assets, cues and timing without replaying the whole film.

For an open project, confirm the project and scene, then use Editor MCP for Timeline changes. When a new package must be registered, use the Library import workflow. Use SFrame CLI for saved-project work. Resolve `sframe-edit` and `sframe-cli` with `sframe skills path <name> --json`. Use the resolved source IDs and existing track structure. Preserve unrelated placements and use one edit batch for a related group when it fits the MCP batch contract.

## Review the assembled Timeline

- Follow the [frame review checklist](frame-review.md). Capture the marked frames from the actual Comp or Timeline, compare them against the working brief and style guide, and recapture the same ticks after making corrections.
- Play or scrub through representative dialogue, visible actions and set changes. Verify the opening, shot starts and ends, action peaks, cuts, overlaps and the final hold. Compare at least two moments within important moving shots to verify the motion as well as the layout.
- Check continuity of facing direction, props, character appearance, hand contacts and scene geography. Verify captions remain legible and match the words being spoken. Listen for missing lines, clipping, abrupt cuts and effects competing with speech.
- Use the system `sframe-edit` skill's `references/mcp-capture.md` for visual evidence at exact times. Verify direct seek and return to a sampled tick. Report the actual checks and any remaining gaps. Capture selected frames when an editable Timeline is the requested deliverable. Export a video when requested.
