# Capture frames through SFrame MCP

Use the SFrame MCP tools when the project is open in the Editor and the client has Read only or Edit access. Call `sframe_get_capabilities` for the granted project ID, tick rate, and limits. Attach with `sframe_project_open_session` and retain its session ID and revision.

- For the composited Timeline, use `sframe_timeline_read` to find the scene ID, duration, and current revision. Call `sframe_preview_capture_frames` with `session_id`, `scene_id`, `expected_revision`, and `positions_ticks`. Use `sframe_preview_capture_frame` with `position_ticks` for a single capture.
- For an isolated Library asset, use `sframe_library_list_clips` to resolve the exact `source`. Call `sframe_preview_capture_source` with `session_id`, `source`, `expected_revision`, and `positions_ticks`. These ticks are relative to the start of the source, before Timeline edits. Supported kinds are Comp, video, image, text, and sticker.

Convert requested seconds to integer ticks using the project's tick rate of 120,000 per second. Round to the nearest tick and choose values strictly before the scene or source ends. For example, 3 seconds, 28.25 seconds, and 55 seconds are `[360000, 3390000, 6600000]`. Send up to 10 ticks per call and inspect each returned PNG in the order requested. Use further calls for additional samples.

Capture uses the background SFrame export worker and leaves the Editor playhead in place. The worker applies supported Timeline filters at the requested tick. For Wry-specific rendering or interactions, check the Editor Preview directly. If MCP reports a revision conflict, read the latest scene and verify against that revision. If capture fails, report the tool error and affected clip ID when available. Keep Timeline edits intact while diagnosing a capture error.
