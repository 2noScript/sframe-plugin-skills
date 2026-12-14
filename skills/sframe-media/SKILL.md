---
name: sframe-media
description: Prepare and place local images, fonts, video, narration, music, effects, and caption data in a SFrame composition.
---

# Prepare media for SFrame

Start with the assets the user supplied or authorized. Bring each asset into the project before rendering. Keep linked fonts, images, footage, and audio local so all workers use the same files. Add narration, music, captions, avatars, or image generation when the brief calls for them. Use available authorized tools for generating or obtaining those assets.

When the request is a finished visual sequence, use these media assets inside or alongside the [delivered Comp Clip](../sframe-comp/references/comp-clips.md#comp-deliverables-from-creative-skills). An asset-only request can be completed with the requested media in the Library.

- Use the Desktop Library and Preview to inspect footage and audio. For a saved project, import with `sframe library import` and read the placement duration from `sframe timeline plan-insert`. Record the clip details available in SFrame when they affect placement. Preserve the aspect ratio of readable images, screenshots, and graphics.
- Follow the [shared preview rule](../sframe-edit/references/timeline-tracks-clips.md#timeline-projects) when preparing a package. Put the actual media in the package and let SFrame derive the editor preview.
- In a standalone HTML composition, put `data-start`, `data-duration`, and `data-media-start` on the video or audio tag. Use `data-has-audio="true"` when a video should contribute its own sound. Set audio gain with `data-volume`.
- For a Desktop project, put placement and trim in `project.json`. Use muted local video inside a Comp Clip and seek it from `renderFrame`. Use [timed local audio cues](../sframe-comp/references/comp-clips.md#place-media) for sound that moves and trims with the Comp. Put independently editable music and voice in Audio Clip packages on an audio track.
- Put fonts inside the project and load them under the authored font family with `@font-face`. Check that the selected files cover the title and caption languages.
- Use timestamped transcript cues to place captions as timed HTML. Where the user wants color grading, noise removal, stems, or media effects outside the supported [composition fields](../sframe-cli/references/standalone-html.md#media-and-assets), prepare the derived asset first and retain the source.
- With replaceable media, bind `data-var-src` and verify default and override paths. Check trim boundaries visually and listen to the final mix where audio placement or levels matter.

Use the [CLI skill](../sframe-cli/SKILL.md) for snapshots and file exports, or use **Export** in the Desktop app. The output handed to SFrame is a local composition and its media files.

## Choose how to run audio tools

Use Editor MCP when connected to an open project with the required permissions. In a terminal-only session, use the SFrame commands listed in the [CLI skill](../sframe-cli/SKILL.md). Read the error from the selected tool before retrying. Both routes use SFrame's installed local models and saved profiles.

For code-generated music and sound effects, use [sframe-sound](../sframe-sound/SKILL.md) to create and verify a recipe. Import the rendered WAV or use its completed Editor MCP Library source, then place it only when requested. Keep the recipe with the project when the user may want to revise the sound.

For a reusable voice from a project Audio clip, call `sframe_voice_profile_create` and poll `sframe_voice_profile_status`. For speech recognition, call `sframe_audio_transcribe` and poll `sframe_audio_transcription_status`. Returned cues use absolute scene ticks. Apply the cues using the [Editor caption edit](../sframe-edit/SKILL.md#apply-edits) when placement is requested.

## Generate narration in Editor

1. Check `speech.voice_profiles` and `speech.providers` in capabilities. Edit access exposes every saved profile and its optional `description` and `gender`. A null gender means unspecified.
2. Call `sframe_audio_synthesize_speech` with the current `session_id`, `expected_revision`, a new UUID `operation_id`, and 1–500 characters of `text`. Supply a `voice_profile_id` or an Audio clip's Library `source` as `reference_source`. For a reference, the optional `provider_id` defaults to VieNeu. References need at least 3 seconds and SFrame uses up to the first 8. Use a supported `language` when the brief specifies one. VieNeu defaults to `vi` and Qwen defaults to `auto`.
3. Save the returned `job_id` and continue any work that can proceed without the audio. Read `sframe_audio_speech_status` with `session_id` and `job_id` when the audio is needed. If the job is still running and no independent work remains, wait a few seconds between status calls. When `status` is `completed`, use `result.source` and `result.duration_ticks`. Read `error.code` on failure. Use `sframe_audio_speech_cancel` to request cancellation. Retry a lost start response with the same operation ID and payload to retrieve the original job.
4. Read the scene's current revision and use a separate [Timeline insert](../sframe-edit/references/editor-mcp.md#insert-from-library) when placement was requested. For a Comp's audio cue, use the WAV as local media. Use a separate job for each line or speaker and wait for an available voice slot if the service returns `SPEECH_BUSY`.
