# Compare rendered frames

Match canvas dimensions and output FPS. Capture both SFrame projects at the same scene-relative ticks using `sframe snapshot --ticks <ticks> --output <dir> --json`. For a reference video, import it into an analysis project and capture it with `snapshot --source <id>`. Match the canvas to the reference aspect ratio. Inspect the nearest samples on both sides of a cut when timing matters.

## Compare one and multiple workers

Render both PNG sequences with the same scene, canvas and FPS into fresh directories. Run these commands from an existing output directory and use your scene ID.

```sh
sframe render <project> --scene <id> --format png-sequence --fps 30 --workers 1 --output worker-1 --json
sframe render <project> --scene <id> --format png-sequence --fps 30 --workers 4 --output worker-4 --json
diff -qr worker-1 worker-4
```

Compare `result.frame_count` in the two responses. If a PNG differs, open the matching frame from both sequences and report the first differing frame. Verify audio by playing video exports with audio enabled. Compare cues such as a clap, narration entrance, or first beat and report the intervals reviewed.

## Compare a reconstruction or migration

Compare matching times using the reference frames available. Check duration, both sides of each cut, text placement, layer order, and relevant motion before checking the audio. For variable-frame-rate footage, prefer source times when they are known. Record any timing approximations and the frames and audio cues reviewed.
