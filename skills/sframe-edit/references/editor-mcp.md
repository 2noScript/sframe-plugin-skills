# Operate an open project through Editor MCP

Use this reference to locate the intended scene and clip, apply a Timeline edit, and verify the result. See the [Editor layout](editor-layout.md) when the request refers to a panel, layer, track, or time shown in Preview.

## Attach to the open project

Follow the tool schema for your connection. When it requires `agent_id`, add your exact SFrame agent ID to the top-level arguments of every tool call, including capabilities and read-only tools.

1. Call `sframe_get_capabilities` and confirm that `project.id` belongs to the intended open project. **Edit** access is required to change it. **Read only** allows inspection and capture. SFrame remembers the permission for each connection on the same project. If the connection or grant is missing, report the missing prerequisite.
2. Call `sframe_project_open_session` with that `project_id`. Use the returned `session_id` and target `scene_id` in `sframe_timeline_read`. Use that read's revision for the edit.
3. Resolve clip identity by placement ID, track, source, and interval. If two clips have the same display name, use the user's described location, such as the active playhead or a named track. Ask for the intended clip only when the ambiguity affects the edit.

### Read requests

| Tool | Arguments | Fields to keep |
| --- | --- | --- |
| `sframe_get_capabilities` | `{}` | `project.id`, `project.permission`, `ticks_per_second`, Properties definitions, `transition_presets`, and capture limits |
| `sframe_project_open_session` | `{ "project_id": "<project-id>" }` | `session_id`, `active_scene_id`, `scenes`, and `revision` |
| `sframe_timeline_read` | `{ "session_id": "<session-id>", "scene_id": "<scene-id>" }` | `scene.timeline.tracks`, `position_ticks`, `revision`, and `transition_cuts` |
| `sframe_library_list_clips` | `{ "session_id": "<session-id>", "offset": 0, "limit": 50 }` | `clips`, `next_offset`, and `revision`. Use `next_offset` as the next `offset` until it is `null`. |

For an edit in another scene, find it by ID in the session's scene list. Call `sframe_scene_select` with `session_id`, that `scene_id`, and the latest `expected_revision`. Read the selected scene again. In multi-scene work, repeat this before starting each scene's edits.

## Insert from Library

This `sframe_timeline_apply_edit` example inserts a built-in Text clip at 2.5 seconds using its Library duration. Use IDs and revision from the current project and generate a new operation UUID. Confirm the source in the Library response.

```json
{
  "session_id": "d47fea6f-2b8f-4d06-bf60-862fe4e7245f",
  "scene_id": "intro",
  "expected_revision": 7,
  "operation_id": "7197c1b5-daa4-4d90-bbe9-a2562448a056",
  "edit": {
    "action": "insert_assets",
    "request": {
      "sources": [{ "source": "plugin:sframe.clips@1.0.0/default", "duration_ticks": null }],
      "start_ticks": 300000
    }
  }
}
```

Use a resolved duration in ticks if Library returns no duration and that duration is known from the asset or the user. Omit `target` to let SFrame choose the track. To indicate a particular track, pass `"target": { "kind": "track", "track_id": "<id>", "edge": "above" }` inside `request`. The edge is used if a valid new track is needed. Inspect the returned placement and its actual track and time after the planner runs. Use separate inserts for assets that need independent start times, and use `placed_clip` to address the new placement.

To place a Library asset on a fresh track, pass `"target": {"kind":"outside","edge":"above"}` inside `request`. To move a placed clip to a fresh track, use `{"action":"move_to_new_track","clip_id":"<placement-id>","start_ticks":360000,"edge":"above"}` as the edit in `sframe_timeline_apply_edit` or as an item in `sframe_timeline_apply_batch`. The edge also accepts `"below"`. SFrame creates the appropriate track for the clip kind and applies the placement together. Use one move edit per new track. Read the timeline again to obtain the generated track IDs.

## Edit an existing placement

Use `sframe_timeline_apply_batch` when a group of up to 32 edits on the same scene should share one Undo step. This request moves the existing `text-7` placement to a compatible track at 3 seconds and updates its text. Later edits in the batch see the results of earlier edits.

```json
{
  "session_id": "d47fea6f-2b8f-4d06-bf60-862fe4e7245f",
  "scene_id": "intro",
  "expected_revision": 8,
  "operation_id": "42f1c98d-408e-47fb-bdd0-ebeb37a76d6e",
  "edits": [
    { "action": "move", "clip_id": "text-7", "track_id": "text-track", "start_ticks": 360000 },
    {
      "action": "set_clip_properties",
      "clip_id": "text-7",
      "updates": [
        {
          "op": "set",
          "address": { "tab": "text", "group": "basic", "field": "content" },
          "value": "A new title"
        }
      ]
    }
  ]
}
```

For a visual placement, a Properties address such as `{"tab":"visual","group":"basic","field":"transform.x"}` sets the horizontal canvas offset. Use `{"op":"reset","address":...}` to restore a field's default when the user requests it. Follow capabilities for field IDs, types, and ranges. If a control definition exposes a `display_scale`, convert between the displayed and stored units.

Inspect a paired placement carrying the same `link_id` before moving, trimming, or splitting linked audio and video. Check adjacent clips on a magnetic track because a committed edit may shift other placements. Read the updated scene for IDs generated by a split or insert before targeting them in a later call. Keep independent user actions as separate Undo steps.

### Check the edit receipt

The receipt includes `scene_id`, `revision`, and `changed`. A request can succeed with `changed: false` when the scene already has the requested state. In a single insert, `placed_clip` identifies the anchor placement and `placed_duration_ticks` gives its saved duration. In a batch, `placed_clips` follows edit order and contains `null` for edits without an inserted placement. Read the scene after an insert or split before using new placement IDs.

To undo or redo a requested change, call `sframe_timeline_edit_history` with `session_id`, `scene_id`, `expected_revision`, a fresh `operation_id`, and `direction: "undo"` or `"redo"`. Re-read the scene to confirm the result.

## Scenes, transitions, and keyframes

- **Scene selection.** Call `sframe_scene_select` with the session, target `scene_id`, and latest `expected_revision`. Scene selection keeps the manifest revision. Use `sframe_project_edit_scenes` with the session, revision, operation ID, and `edit: {"action":"create","template_scene_id":"<id>"}` to create an empty scene using the template scene's canvas. Use `edit: {"action":"delete","scene_id":"<id>"}` only for an explicitly requested scene deletion. Deletion removes that scene's Undo history. Read the resulting active scene and project before continuing.
- **Transitions.** In `transition_cuts`, choose the intended cut by its track and adjacent placement IDs. Check `locked` and `available_duration_ticks`. Send `{"action":"add_transition","source":"plugin:sframe.clips@1.0.0/crossfade","from_clip_id":"<left-id>","to_clip_id":"<right-id>"}` with the preset source from capabilities. Read the newly assigned transition ID. Set duration with `set_transition_duration`, its `transition_id`, and `duration_ticks`. For example, 0.5 seconds is 60,000 ticks. Keep the duration within the limits of that cut. A `null` duration restores the preset default subject to the available space.
- **Keyframes.** Check the property definition supports keyframes. Send the scene tick in `position_ticks`, the exact property address, numeric `value`, and optionally `easing` as `linear`, `hold`, or `ease_in_out`. SFrame converts the scene tick to the placement's keyframe time. Verify at the edited tick and a neighboring tick.

## Generate narration

For spoken audio, read the [media skill](../../sframe-media/SKILL.md#generate-narration-in-editor) to choose a voice and language. Start `sframe_audio_synthesize_speech` with the current `session_id`, `expected_revision`, a fresh `operation_id`, and the text. Keep the returned `job_id`. The tool returns while synthesis is running.

Call `sframe_audio_speech_status` with `session_id` and `job_id`. Continue independent work while the job is `running`. When it is `completed`, use `result.source` and `result.duration_ticks` to place the clip with `insert_assets`. Read the latest scene revision before placing it. Use `sframe_audio_speech_cancel` with the same IDs if the user cancels the narration.

To save a reusable voice, call `sframe_voice_profile_create` with `session_id`, `expected_revision`, a new `operation_id`, the Audio `reference_source`, `provider_id`, and a `name`. Poll `sframe_voice_profile_status` for the saved profile ID. Use `sframe_voice_profile_cancel` to cancel it. These tools require Edit permission.

To get a transcript from a scene, call `sframe_audio_transcribe` with `session_id`, `expected_revision` and a new `operation_id`. Specify `scene_id`, a `clip_ids` array, range ticks and the Whisper `language` when needed. Poll `sframe_audio_transcription_status` for `text`, `cues` and their revision. To cancel, use `sframe_audio_transcription_cancel`. To add subtitles, confirm the revision and apply `insert_captions` with the returned cues.

## Verify and recover

Re-read the changed scene. For timing edits, compare start, end, and source offset. For appearance changes, capture at matching scene ticks before and after the edit. At a cut, use `cut_ticks - 1` and `cut_ticks` when both positions are inside the scene.

Use `sframe_preview_capture_frames` with `session_id`, `scene_id`, `expected_revision`, and `positions_ticks`. Use `sframe_preview_capture_source` with the Library `source` and clip-local ticks to inspect the asset before placement. Each request accepts 1–10 positions and returns PNGs in that order. [Capture timing and limits](mcp-capture.md)

| Result | Next action |
| --- | --- |
| `REVISION_CONFLICT` | Read the latest scene, confirm the target and intent, and use a fresh operation ID for the revised request. |
| `SCENE_NOT_ACTIVE` | Confirm the intended scene. Select it and read again before committing. |
| `PROJECT_CHANGED_ON_DISK` | Have the user reload the project, then attach or read again as needed. |
| `SESSION_EXPIRED` | Confirm the open project and attach again before replanning. |
| `PROJECT_ACCESS_DENIED` | Report the permission or project scope needed for the requested edit. |
| `UNKNOWN_LIBRARY_SOURCE` | Read the Library again and use the exact source string in its response. |
| Rejected batch | Read the reported edit number and error. The batch commits together or leaves the scene unchanged. |
| Transport interruption with unknown result | Retry the identical request and operation ID within the same session. If the session is gone, inspect the current scene before acting. |

If the live edit schema lacks the requested operation, report that specific gap. Use the Editor API for live edits so revision and Undo history stay in sync.

Report the changes confirmed by the final scene read, including any independent edits that succeeded when another operation remains blocked.
