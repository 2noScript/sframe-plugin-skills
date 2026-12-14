---
name: sframe-edit
description: Edit an open SFrame project through the Editor MCP tools. Use when an agent needs to inspect project scenes and Library assets, place or edit Timeline clips, undo or redo a change, or verify the result in rendered frames.
---

# Edit a project in SFrame

Read [Editor layout and editing model](references/editor-layout.md) to understand what the panels show and how scenes, tracks, sources, and placements relate. Use the [Editor MCP reference](references/editor-mcp.md) for exact requests and recovery from conflicts.

## Create content from Project Chat

For a new film, scene, or animation, use [comp](../sframe-comp/SKILL.md) to author and validate the editable Comp Clip. Use [sframe-story](../sframe-story/SKILL.md) for narrative planning. Resolve the finished source in the Library before placing it through Editor MCP. Report the source and confirmed Timeline placement. Export when requested.

## Read the project

1. Call `sframe_get_capabilities` to identify the granted project, its permission, the tick rate, and available Properties definitions. Read only allows inspection and capture. Edit is required to change the Timeline.
2. Attach with `sframe_project_open_session` using that `project_id`. Record the returned `session_id`, `active_scene_id`, and list of scenes. If the granted project differs from the one requested, have the user open and grant the intended project in SFrame.
3. Read the affected scenes with `sframe_timeline_read`. Use returned IDs for scenes, tracks, and clip placements. When the request spans the project, inspect all affected scenes before editing. Plan edits by scene and preserve track and clip relationships outside the request.
4. Resolve sources with `sframe_library_list_clips`. Follow `next_offset` if the desired asset is on another page. A Library `source` identifies the asset. A Timeline `clip_id` identifies one placement of that asset.

## Interpret the layout

- Read `scene.timeline` for canvas size and tracks in top-to-bottom order. Identify Main by `kind: "visual"` and `role: "main"`. Check track kind, lock state, and adjacent clips before a move or trim.
- Interpret time in scene ticks, pixel positions in canvas coordinates, and Properties by their published IDs. Use a composited Timeline capture to confirm which layers are visible.

For authored manifest and package fields, read the [clip placement contract](references/timeline-tracks-clips.md#timeline-projects).

## Apply edits

Use the Editor MCP tools for live Timeline edits so SFrame saves the edit and includes it in the Editor Undo history. Project Chat can edit any explicitly identified scene in the granted project using its current revision. Other MCP clients select the intended scene with `sframe_scene_select` before editing it. Read the target scene before applying changes.

Timeline positions are absolute within the scene. Convert seconds to integer ticks using `ticks_per_second` (120,000). For example, 2.5 seconds is 300,000 ticks. Source positions are relative to the asset and use their own clock origin.

| Intent | Edit action and inputs |
| --- | --- |
| Place a Library asset | `insert_assets` with `request.sources` and `request.start_ticks`. Use the exact Library source and the insertion fields advertised by capabilities. |
| Move a placed clip | `move` with `clip_id`, destination `track_id`, and new `start_ticks`. |
| Move a clip onto a new track | `move_to_new_track` with `clip_id`, `start_ticks`, and `edge` (`"above"` or `"below"`). SFrame creates a track of the source clip's kind and moves the clip in the same edit. |
| Trim an edge | `trim_start` with `start_ticks` or `trim_end` with `end_ticks`, plus `clip_id`. Supply the desired Timeline boundary. |
| Split a clip | `split` with `clip_id` and Timeline `at_ticks`. |
| Change content or Properties | `set_clip_properties` with `clip_id` and `updates`. Use the published field addresses, value types, and limits. |
| Duplicate or remove placements | `duplicate_clips` or `delete_clips` with `clip_ids`. Use placement IDs from the current scene. |
| Change track state | `set_track_hidden`, `set_track_muted`, or `set_track_locked` with the target track ID and the intended state. |
| Set canvas size | `set_canvas_size` with canvas pixel dimensions `width` and `height`. |
| Edit a Transition | Read `transition_cuts` from the scene and `transition_presets` from capabilities. Use `add_transition`, `set_transition_duration`, or `remove_transition`. |
| Attach a Filter or Effect to one visual clip | `attach_clip_preset` with its Library `source`, destination `track_id`, and placement `clip_id`. |
| Set or remove a keyframe | Use `set_clip_keyframe` or `remove_clip_keyframe` with the placement ID, property address, and scene `position_ticks`. |
| Add captions from timed cues | Use `insert_captions` with cue objects containing `start_ticks`, `end_ticks`, and `text`. |
| Apply a caption's text style across its group | `apply_caption_group_text_style` with the source caption's `clip_id`. Read its group first. |
| Undo or redo | Call `sframe_timeline_edit_history` with `direction` set to `undo` or `redo`. |

Use `sframe_timeline_apply_edit` for one edit, or `sframe_timeline_apply_batch` with ordered `edits` for a related group in the same scene. Send `session_id`, `scene_id`, the latest `expected_revision`, and a fresh UUID as `operation_id`. A successful batch is one Undo step. Read `placed_clip` or `placed_clips` for newly inserted clips before issuing changes that need those IDs.

For a clip already on the Timeline, send an edit such as `{"action":"move_to_new_track","clip_id":"<placement ID>","start_ticks":240000,"edge":"above"}`. Use one such edit per clip when the user wants a separate track for each. For a Library asset, set `"target":{"kind":"outside","edge":"above"}` inside the `insert_assets.request` object to create a compatible track and place the asset together. Core preserves the track order for each kind. Keep a clip's current `start_ticks` when the user only asks to change layers. A linked pair must be moved together. The new-track move accepts a single placement without a linked partner. Read the scene again for the generated track IDs. Empty secondary tracks can disappear after an edit. If a previously read track ID is gone, read the scene again and use the new-track form when the user asked for a separate track.

On a transport interruption with an unknown result, retry the identical payload using its original operation ID within the same session. On `REVISION_CONFLICT`, read the latest scene, check whether the intended edit still applies, and use a new operation ID for the updated request. On `SESSION_EXPIRED`, reattach to the granted project and read the scene again. If SFrame reports a disk change, have the user reload the project before retrying.

Edit a Comp's placement and published Properties through the Timeline API. Read the [scene, Transition, and keyframe workflows](references/editor-mcp.md#scenes-transitions-and-keyframes) for those edits.

## Verify the result

Read each changed scene again and confirm the requested placement, trim, or Properties. For visual edits, capture the committed revision with `sframe_preview_capture_frames`, including the affected boundaries where useful. To inspect a Library clip in isolation, use `sframe_preview_capture_source` with clip-local ticks. Both tools return up to 10 PNGs in request order. Keep verification focused on the changed scenes. [MCP capture workflow](references/mcp-capture.md)
