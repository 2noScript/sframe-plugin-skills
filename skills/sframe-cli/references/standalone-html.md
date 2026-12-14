# Standalone HTML compositions

## Frame and clip timing

- Pass a directory containing `index.html` or the path to an HTML entry. Styles and scripts can be inline or local files. Lay out the scene at its declared `data-width` and `data-height`.
- `data-start="intro + 0.5"` starts a clip half a second after the clip with `id="intro"` ends. SFrame can infer durations for certain media and nested compositions. Declare a duration for timed HTML elements, including images.
- SFrame identifies timed clips by `data-start` and locates their DOM nodes by `id`. Follow the [timeline, track, and clip standard](../../sframe-edit/references/timeline-tracks-clips.md) to choose clip boundaries and editor tracks.

## Animation

**GSAP.** Load a local browser bundle before the scene script. Build a paused timeline, place tweens at the intended time in seconds, and register the completed timeline under the exact composition ID. Use `fromTo` when you need explicit start and end values.

```js
const timeline = gsap.timeline({ paused: true });
timeline.fromTo("#title", { opacity: 0, y: 24 },
  { opacity: 1, y: 0, duration: 0.5 }, 0.5);
(window.__timelines ??= {}).intro = timeline;
```

**Canvas, Three.js, and other scripted motion.** Draw from `event.detail.time` in an `sframe-seek` listener. Register an asynchronous draw via `event.detail.waitUntil(promise)` synchronously in that listener. Alternatively, expose `window.__sframePlayback.seek(t)` and return a promise if drawing is asynchronous. The root bridge prefers the authored `__sframePlayback.seek` hook when it exists. Use explicit time control for CSS keyframes, WAAPI, Lottie, or any library with its own play loop.

## Nested scenes and variables

- Write nested compositions inline or mount a file via `data-composition-src`. Use the same `data-composition-id` for its host, the child root, and the timeline key. Put a child file's markup, styles, and scripts inside its `<template>`. Resolve file and asset paths relative to the document referencing them while keeping all assets inside the project.
- A child timeline starts from local time zero. The host's timing places it in the parent. Use `data-playback-start` to begin partway through the child.
- Declare defaults via `data-composition-variables`. Set instance values on the host via `data-variable-values`. Read them with `window.__sframe.getVariables()`, passing the inline scene's ID when an inline ES module needs its own scope.
- In a timeline Comp package, use placement values from `params` in `renderFrame({ timeTicks, params })`. Composition variables in standalone HTML require the Wry runtime.
- Use `data-var-src` to replace an image, video, or audio source. For adjustable text or CSS values, read variables in JavaScript and set `textContent` or a CSS custom property.

## Media and assets

- Apply timing to each actual `<video>` or `<audio>` tag. Use `data-media-start` to trim a source, `data-has-audio="true"` to include a video's audio, and `data-volume` to set gain.
- `data-playback-rate` accepts 0.1 through 10. A `rate` lane in `data-automation` takes precedence and uses clip-local seconds. For example, a lane can contain `{"version":1,"lanes":[{"target":"rate","points":[{"t":0,"v":0.5},{"t":1,"v":2}]}]}`.
- Package local fonts and reference them via `@font-face`. Choose a font file that covers the language used. The runtime waits for document fonts while initializing the scene.

## Reuse local sources

Check the provided project for an existing source that meets the brief. Copy the files and local assets the chosen source uses. Adapt its timing and variables to the target.

- For standalone HTML, mount a reusable scene with `data-composition-src`. Use per-instance variables for changes such as text or color. Scope selectors when reusing markup.
- For an Editor Comp Clip, write the package with its own HTML, CSS, and seekable `animation.js`. Place the package through `project.json` using the [clip package and placement standard](../../sframe-edit/references/timeline-tracks-clips.md#timeline-projects).

When placing the same source more than once, snapshot each instance to verify its values and timing.

Adapted from [HyperFrames authoring conventions](https://github.com/heygen-com/hyperframes/blob/562da80490bde967f4e8c2f0a771f0c32879b5b1/skills/hyperframes/SKILL.md) for the SFrame runtime.

## Standalone HTML example

Place these three files together for a standalone composition. The stage shows two sequential titles and an overlapping badge. For an Editor Comp Clip, follow the [Comp package contract](../../sframe-comp/references/comp-clips.md).

**index.html**

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>SFrame</title>
  <link rel="stylesheet" href="scene.css">
</head>
<body>
  <main data-composition-id="intro" data-start="0" data-duration="3"
        data-width="640" data-height="360">
    <section id="title-clip" class="clip title"
             data-track-index="1" data-start="0" data-duration="1.5">
      <h1>SFrame</h1>
    </section>
    <section id="closing-clip" class="clip title"
             data-track-index="1" data-start="1.5" data-duration="1.5">
      <h1>Ready to edit</h1>
    </section>
    <aside id="badge-clip" class="clip"
           data-track-index="2" data-start="0.75" data-duration="1.5">
      <span>Live preview</span>
    </aside>
  </main>
  <script src="scene.js"></script>
</body>
</html>
```

**scene.css**

```css
body {
  margin: 0;
}

[data-composition-id="intro"] {
  position: relative;
  width: 640px;
  height: 360px;
  background: #122039;
  color: #fff4dc;
}

.title {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}

.title h1 {
  margin: 0;
  font: 700 58px/1.1 system-ui, sans-serif;
}

#badge-clip {
  position: absolute;
  z-index: 1;
  left: 24px;
  bottom: 24px;
}

#badge-clip span {
  display: block;
  padding: 8px 12px;
  border-radius: 4px;
  background: #7bdcc8;
  color: #122039;
  font: 600 16px/1.25 system-ui, sans-serif;
}
```

**scene.js**

```js
const titles = Array.from(document.querySelectorAll(".title"));

function drawAt(seconds) {
  for (const clip of titles) {
    const elapsed = seconds - Number(clip.dataset.start);
    const progress = Math.min(1, Math.max(0, elapsed / 0.4));
    const eased = 1 - (1 - progress) ** 3;
    const title = clip.firstElementChild;
    title.style.opacity = 0.25 + 0.75 * eased;
    title.style.transform = `translateY(${(1 - eased) * 16}px)`;
  }
}

window.addEventListener("sframe-seek", (event) => drawAt(event.detail.time));
drawAt(0);
```

## Authoring contract

| Unit | Source | Authoring decision |
| --- | --- | --- |
| Timeline | The root element with `data-composition-id`, `data-width`, `data-height`, and the composition duration | Declare the requested total with `data-duration` and plan the intervals inside it. |
| Track | A nonnegative integer in each clip's `data-track-index` | Reuse the same index for sequential clips of the same purpose. Use separate indices for layers that overlap and need to be independently visible in the timeline. |
| Clip | An authored HTML element with a stable, document-unique `id`, `class="clip"`, and `data-start` | Make a separate clip when an element needs independent selection, timing, or trimming. Use `data-duration` for HTML clips and explicit media placements. See the [composition reference](#frame-and-clip-timing) for duration inference. |

Clip time is local to the composition that declares it and is written in seconds. A clip is active on `[start, start + duration)`. Two clips can share a track when the first ends at the instant the second starts. A track index is editor metadata. CSS `z-index` determines visual stacking, and the order of tracks does not change render timing. Preserve a project's existing numbering. For existing clips without a track index, the desktop editor groups them by clip kind.

## Decide what gets a clip

- Use one clip for elements that move and trim together, such as a title and its decorative icon. Put them inside a single timed wrapper. Turn the icon into a separate clip if it needs a separate entrance, duration, or edit.
- Declare every independently editable clip in HTML. Put motion in CSS or JavaScript. Use a separate child composition when a scene needs its own local timeline, or when reusing it across multiple placements.
- Keep persistent backgrounds and layout wrappers as ordinary HTML unless they need a separately editable interval. Place timed video and audio on the actual media tag. Give narration, music, and overlapping effects separate tracks when the project includes them. Read the [media skill](../../sframe-media/SKILL.md) when placing them.

The desktop editor shows the clips of the open root. A nested scene occupies one host clip in its parent's timeline. Edit the nested source to change that scene's internal clips.

## Plan and edit

An editable three-second composition could use the following plan. The overlap between the scene and badge is intentional.

| Track | Clip ID | Start | Duration |
| --- | --- | --- | --- |
| 1 | `title-clip` | 0 s | 1.5 s |
| 1 | `closing-clip` | 1.5 s | 1.5 s |
| 2 | `badge-clip` | 0.75 s | 1.5 s |

The [standalone HTML example](#standalone-html-example) implements this plan. Each title is a clip, while the badge appears across both titles.

For an edit, run `sframe timeline <project> --json` to find the clip by ID, track, and resolved start. Change the placement or content of that clip in the source. If moving it, inspect any `data-start` expressions that reference its end and any animation keyed to absolute time. If changing an explicit start to a relative expression, update custom seek code that reads the start as a number. Preserve existing clip IDs so later requests can refer to the same clip.

Run the timeline again and inspect the affected clips. Project clips carry exact values in `timeline_timing.start_ticks` and `timeline_timing.duration_ticks`. Standalone compositions report `start_ms` and `duration_ms`. Check `track_index` when it is present. Preview or snapshot around their boundaries. A source edit followed by a reload in the desktop editor updates the track layout and restores the current playhead.
