# SFrame Editor layout and editing model

Read this before planning an edit that refers to an Editor panel, a selected scene or track, a visible layer, or a playhead position.

## Editor panels

The default workspace has Library on the left, Preview and Properties across the upper editor area, and Timeline below them. Panels can be resized and Timeline can show multiple panes. Use the pane names and scene IDs to resolve the user's target.

| Panel | What the user sees or edits | Where the agent reads it |
| --- | --- | --- |
| Library | Reusable project clips and built-in presets. Each card represents a source that can be placed several times. | `sframe_library_list_clips` returns each `source`, `name`, `kind`, `track_kind`, and known duration. |
| Timeline | Scene tabs, a ruler and playhead, track headers, clip placements, and Transition markers at cuts. | `sframe_project_open_session` lists scenes. `sframe_timeline_read` returns tracks, placements, playhead, and `transition_cuts`. |
| Properties | Settings for the selected item. A Library item describes a source. A selected Timeline clip has placement-specific settings. | `sframe_get_capabilities` publishes field definitions. Read the placement's saved `properties` and `animation` in the Timeline. |
| Preview | The active scene's composited canvas at the playhead. Editor zoom and Fit affect on-screen presentation. | Read canvas size and timing from the Timeline. Use a [Timeline capture](mcp-capture.md) to inspect the actual image. |

Scene IDs come from `scenes[].id` and the current scene is `active_scene_id`. In a Timeline response, the target scene is `scene.id`. Its nested `scene.timeline.id` identifies the Timeline object. Send the scene ID when a tool asks for `scene_id`. `position_ticks` is available for the active scene. It is `null` for another scene, so ask for a specific time or select the intended scene when the edit depends on its playhead.

## Tracks and compositing

Read `scene.timeline.tracks` in array order from top to bottom. For visual content, a higher track is composited above a lower one. Each kind has a placement rule.

| Track | Accepted clip | Where it appears |
| --- | --- | --- |
| Main (`kind: "visual"`, `role: "main"`) | Comp, Image, Video | The single Main track in the scene |
| Visual Overlay (`kind: "visual"`) | Comp, Image, Video | Above Main |
| `text` | Text and captions | Above Main |
| `sticker` | Sticker | Above Main |
| `filter` | Filter preset | Above Main. Processes visible tracks below while the clip is active. |
| `effect` | Effect preset | Above Main. Processes visible tracks below while the clip is active. |
| `audio` | Audio | Below Main. Contributes to the audio mix. |

A visual clip can move between Main and a compatible Visual Overlay. Clips on the same track can meet at an edge. The planner checks locked tracks, overlaps, and magnetic placement. Main and locked tracks persist when empty. Other empty tracks may be removed after an edit, so re-read track IDs before a later move.

Read `locked`, `hidden`, `muted`, and `magnetic` independently. Omitted track flags are false. A hidden visual track can still contribute audio. A Video placement can also have `source_audio_enabled: false` after audio detachment. To keep a linked video and audio pair aligned, inspect both placements sharing `link_id` before changing timing.

A preset attached to a Visual clip applies to that placement alone. Its attached Effects run in array order, followed by its Filter. Use a standalone Filter or Effect track when the user wants to process the composite of the tracks below. A Transition joins two adjacent placements at a cut. Read `transition_cuts` and use its placement IDs and available duration.

## Sources, placements, and timing

The project owns multiple scenes. A scene owns its canvas, duration, tracks, and transitions. A track owns its clip placements. A placement's `source` points back to a Library asset. Reusing an asset creates independent placements with their own IDs, trim, Properties, and keyframes.

| Field | Meaning |
| --- | --- |
| `clip.id` | Identity of a single placement inside the scene. Pass it as `clip_id` in edits. |
| `clip.source` | Shared Library source. Use it when inserting the asset. |
| `start_ticks`, `duration_ticks` | Placement start and length in the scene. End is their sum. |
| `media_start_ticks` | Start offset within the source. Omitted means zero. |
| `properties`, `animation` | Placement settings and saved keyframes. Read capability definitions for supported fields and defaults. |
| `is_caption`, `caption_group_id`, `caption_index` | Caption membership and order within a group. Inspect the group before applying a shared style. |

SFrame uses 120,000 ticks per second. A clip is active in `[start_ticks, start_ticks + duration_ticks)`. For a clip starting at 2 s with a 1 s source offset, the scene at 3 s shows the source at 2 s at normal speed. Speed ramps change this mapping. Let SFrame resolve source timing and use composited captures to verify it. Trim and split operations take positions in the scene.

## Visual properties and verification

Use the `tab`, `group`, and `field` IDs published by capabilities and check their allowed values. Visual Transform uses canvas pixels relative to the placement's centered position, scale `1` for 100%, rotation in degrees, and opacity from 0 to 1. Preview zoom has no effect on these values. When editing animated properties, inspect the existing keyframes and distinguish a change to the base value from a keyframe at a specific scene tick.

Timeline reads show saved placement data. A Comp can draw moving content inside its own layer, so use Preview capture to determine what is visible at a given tick. Check a composited Timeline frame for alignment, stacking, and the combined effect of overlay tracks. Use an isolated source capture to inspect the original asset before placement.

Continue with the [Editor MCP edit requests](editor-mcp.md).
