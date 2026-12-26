# Analyze a reference video

Work with a local reference path. Keep analysis artifacts outside the authored clip packages so they stay out of the Library.

## Build a timeline of evidence

Create a separate analysis project in an existing working directory. Import the reference video and retain its returned Library source ID.

```sh
sframe project create . --name Reference --json
sframe library import Reference ./reference.mp4 --json
```

Use the Desktop Library and Preview to review the reference. Record its visible aspect ratio, start and end times, first audible cue, and source FPS when known. To read the source duration from the CLI, use `timeline plan-insert` with the imported source and no `duration_ticks`.

Capture representative source ticks with the CLI. Replace the example ID with the source returned by the import and keep the requested ticks within its duration. A second is 120,000 ticks. The capture uses the project canvas, so match its aspect ratio and dimensions to the reference for visual comparison.

```sh
sframe snapshot Reference --source clips/video/reference-a1b2c3 --ticks 0,12000,24000 --output frames --json
```

Use widely spaced samples for orientation, then capture near candidate cuts. Use consecutive frames at the known source rate when possible. For a hard cut, record the first visible frame of the incoming shot. A dissolve or wipe has a time range and two layers. Record observed source times separately from the chosen output frame rate when timing varies.

## Describe the editable layers

For each shot, record its in-frame, out-frame, framing, background, media, caption or graphics content, and any observed animation or transition. For text and graphics, record the visible bounds, alignment, line breaks, colors, and the first and last visible frames. Use exact fonts and assets when available. For motion, sample geometry at the start, end, extrema, and intermediate points that distinguish easing or direction.

Put each layer the user is expected to edit on a named Timeline track or expose its intended controls in a Comp Clip. Let overlapping footage and overlays keep their original timing. If the supplied video is the only source for a particular shot, represent the retained footage as an editable clip interval and document any flattened artwork it still contains. Treat cut candidates, OCR, recognized fonts, and inferred easing as hypotheses until checked against the source.

Verify timings and layers with SFrame snapshots. Use `sframe render` or **Export** in Desktop to review the full reconstruction and listen for audio sync. Record the boundaries, duration, and audio cues reviewed. Resolve the system `sframe-cli` skill with `sframe skills path sframe-cli --json`, then read its `references/frame-comparison.md`.
