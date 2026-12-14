# Author a seekable Comp Clip

Use this contract to author a Comp package for an SFrame project.

## Comp deliverables from creative skills

For finished content created or reconstructed for an SFrame project, deliver a validated package under `clips/comp/<id>/` with `data-clip-kind="comp"`. Count the delivered Comp packages or Library sources when reporting completion. For a single film, keep characters, props, sets, shots, and any audio and captions tied to the film inside one Comp. Give separately editable scenes or shots their own Comp packages when requested. User-supplied source footage and independent media can keep their native clip types as supporting assets.

Honor planning-only requests, edits to existing clips, and requests to prepare individual media assets at their requested scope. Register the Comp in the project's Library when delivery is for an existing project, and place it on the Timeline when placement is authorized. Provide the resolved source and, when placed, the scene, position, and duration. Export a video when requested.

## Set package boundaries

- Give each shot that the user wants to move or trim independently its own package. Group internal layers and cues that move together in one package.
- Use the existing scene's canvas and timing constraints when authoring for a known placement. Expose requested per-placement inputs through `renderFrame` parameters. [Placement contract](../../sframe-edit/references/timeline-tracks-clips.md#timeline-projects)

## Build the package

- When the brief specifies a template, use the [Comp template catalog](comp-templates.md) to open its guide. Apply every technique it lists to a visible layer and adapt its source examples to the requested content. Follow the [technique contract](comp-style-guides.md#read-the-technique-list).
- Put the package at `clips/comp/<name>/` next to the project's other clip packages. Set the placement's `source` to that directory.
- In `index.html`, create one `<template data-clip-kind="comp">` with `data-clip-name`, positive integer `data-clip-duration-ms`, and `data-clip-fingerprint`. Include `<link rel="stylesheet" href="./style.css">` and exactly one `<script type="module" src="./animation.js"></script>` inside the template. Follow the [shared preview rule](../../sframe-edit/references/timeline-tracks-clips.md#timeline-projects).
- Choose a browser-ready CDN artifact using the [graphics library guide](comp-graphics.md). Load third-party JavaScript from pinned HTTPS URLs. Declare each dependency in the HTML `<head>` with SHA-256 integrity and keep the timeline state for each placement inside `mount`.
- The template's module entry remains `./animation.js`. Import an ESM library there using a versioned HTTPS file URL or its exact import-map key. The Comp entry owns `mount` and calls the library to draw the requested tick.
- Keep models, textures, video, fonts and narration owned by each clip inside its package. SFrame uses the same verified JavaScript bytes for Preview and export workers.
- Run `sframe fingerprint <package-directory>` after the final source or asset edit. Run `sframe validate-comp <package-directory> --json` before adding a placement. Then execute the acceptance checks for resource loading and rendering.

### Classic script with a browser global

Use this syntax for a browser distribution that exposes a global. Scripts load in document order before `animation.js` mounts. GSAP in this example is available as `gsap` in the module. Keep the tween or timeline itself inside `mount`. Because globals are shared by the scene, use the same version for all Comp clips that use the same global. Place script declarations in `<head>` and use the exact HTTPS URL and SHA-256 SRI value.

```html
<head>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"
          integrity="sha256-lsAbgfRKMpDitFMvVeLJU0sq3EMnOhnzdWsstB8P0LY="
          crossorigin="anonymous"></script>
</head>
```

### ES modules with an HTML import map

In `animation.js`, import the library by its versioned HTTPS URL or its import-map key. In `<head>`, use one `<script type="importmap">` with the SHA-256 SRI for every HTTPS file in the module graph. To import by a bare name such as `three`, add an exact name-to-URL entry to the `imports` table. Remote modules can import declared dependencies by absolute HTTPS, relative path, or same-origin root-relative path. Choose a browser-ready ESM artifact that resolves its own bare dependencies and use final URLs that respond directly. First use needs access to the CDN. Later loads can reuse the verified module cache.

```html
<head>
  <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js"
    },
    "integrity": {
      "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js": "sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=",
      "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js": "sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8="
    }
  }
  </script>
</head>
```

```js
import * as THREE from "three";
```

Generate an SRI value from the exact response body with `printf 'sha256-' && openssl dgst -sha256 -binary library.js | openssl base64 -A`. The file used to compute the hash stays outside the Comp package. SFrame caches each verified download by hash. [HTML import maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) · [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity)

## Use one source clock

Export `mount(root, { ticksPerSecond })` from `animation.js`. It may initialize asynchronously. Return an object with `renderFrame({ timeTicks, params })` and, when resources need cleanup, `dispose()`.

1. Initialize data, decoded assets, canvas, and library instances in `mount`. Scope DOM queries to `root`. Keep mutable animation state inside the invocation of `mount` so two placements of the same source are independent.
2. Derive every visible state from `timeTicks`, `params`, and local assets. Convert to seconds using `timeTicks / ticksPerSecond` at the library boundary. Preserve fractional ticks. Core has already applied the source offset. Upcoming interval boundaries and visibility changes must be computed by direct comparison with the current time.
3. If the frame needs asynchronous work, return a Promise that resolves when the target media is ready and the draw calls are done. Surface an error with the missing resource or unsupported API. A fixed delay is not evidence that the requested frame is ready.
4. Release owned resources in `dispose` when the runtime calls it. Keep rendering valid if the same instance later receives another active time.

```js
export function mount(root, { ticksPerSecond }) {
  const title = root.querySelector(".title");
  if (!title) throw new Error("Missing Comp title element");

  return {
    renderFrame({ timeTicks, params }) {
      const seconds = timeTicks / ticksPerSecond;
      const progress = Math.max(0, Math.min(1, seconds / 0.75));
      title.textContent = params.title ?? "City at dusk";
      title.style.opacity = String(progress);
      title.style.transform = `translateY(${(1 - progress) * 24}px)`;
    },
  };
}
```

The frame must match when sampled directly, after A → B → A, after changing parameters at the same tick, and in a fresh worker. Drive CSS or WAAPI motion explicitly from the requested time. Wall-clock time, free-running CSS animations, `requestAnimationFrame` drawing loops, accumulated deltas, and unseeded randomness must not control visible state. For generative content, derive values from a seed and stable element identifiers or precompute samples and query by tick. For stateful physics or particles, use deterministic samples or fixed-step checkpoints that can restore any requested frame.

## Integrate graphics libraries

Use the [graphics library guide](comp-graphics.md) to select a library and a seek strategy. Check the exact renderer, shader or decoder features the Comp needs. Keep the stage marked unverified until both Preview and worker produce the requested frames.

## Place media

- Use local muted video inside the Comp for imagery or textures. Choose the requested source time from `timeTicks` and your authored cue. For example, a texture that starts one second into the Comp samples `mediaInSeconds + timeTicks / ticksPerSecond - 1` while that cue is active. Respect the cue boundaries.
- Before drawing the texture, make sure the requested frame is ready. Use the selected backend's seek behavior. Set up completion or error handling before starting an asynchronous seek. Skip a redundant seek to a frame already ready. Support workers with synchronous seek behavior and avoid relying on one browser-specific callback without verifying it.
- For sound that moves and trims with the Comp, declare `<audio id="narration" src="./narration.wav" data-start="1.8" data-duration="5.84"></audio>` in the template. Use unique cue IDs and files within the package. Timing is in seconds with millisecond precision. Optional `data-media-start` sets the source in-point and defaults to zero. Core handles playback and mixing at 1×. Keep `autoplay`, `loop`, `muted`, and JS calls to `play()` out of the audio cue.
- Keep narration or music that users need to select and edit separately on Timeline Audio Tracks. Bundled Demo scene `signal-narration` demonstrates one Comp with an internal voice cue.

## Acceptance checks

Run checks on the actual `project.json` and scene containing the Comp. A standalone library sample verifies the API in isolation.

1. After package validation, validate the actual placement with `sframe lint project.json --scene <scene-id> --json` and `sframe timeline project.json --scene <scene-id> --fps <fps> --json`. Confirm the source path, duration, and source in-point.
2. In Wry Preview, visit the start, motion peaks, media cue boundaries, and last visible frame. Scrub forward, backward, and directly to the same frame. Verify trim, split, and two placements with different params. Where audio is used, inspect sync at the cut. For a file-based Wry check, use `sframe snapshot project.json --backend webview --scene <scene-id> --at <scene-time-in-seconds> --output <dir> --json`.
3. Capture the same times through [SFrame MCP](../../sframe-edit/references/mcp-capture.md) when the project is open in the Editor. This exercises the actual module, `mount`, and `renderFrame` in the export worker. For a standalone CLI render check explicitly set `SFRAME_CAPTURE_WORKER` to the built `sframe-engine-worker`. The CLI `check --determinism` exercises Wry's initial-frame round trip.
4. Compare one-worker and multi-worker renders at the same FPS and resolution using their PNG frames or decoded RGBA. Compare Preview and worker at matching indices for content, timing, compositing, and visible drift. [Frame comparison](../../sframe-cli/references/frame-comparison.md)
5. If a check fails, fix the cause and rerun the failed stage before delivering the clip. If a stage is blocked, report the package, scene and clip ID, library version, runtime, frame or tick, and the specific error. Mark the Comp as unverified until that stage passes.
