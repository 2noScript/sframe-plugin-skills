# Timeline, tracks, and clips

## Timeline projects

The example below uses a pinned Text plugin. Use `sframe init` to create a project and `sframe library pin-pack` to add a clip pack when authoring through the CLI.

- Declare the current project manifest version (`17`), a project ID and name, and a `scenes` array. Give each scene one timeline with an ID, name, width, height, and `duration_ticks`. Use integer ticks at 120,000 ticks per second. One millisecond is 120 ticks. IDs and names stay available to the editor and the agent.
- List tracks from top to bottom. Place visual overlays, text, filter, and effect tracks above exactly one visual track with `"role": "main"`. Place audio below it. Leave `clips: []` for an empty track. Clips on the same track may meet at a boundary.
- Set `"hidden": true` on a visual, text, filter, or effect track to hide its contribution in preview and export. Hidden track clips retain their placement and audio. Omit the field for a visible track.
- Applying a timeline edit removes empty, unlocked secondary tracks in the edited scene. The main track and locked tracks can remain empty.
- Put `id`, `name`, `source`, `start_ticks`, and `duration_ticks` on each placement. Use `media_start_ticks` for its source in-point and `variables` for per-placement input. For visual placement edits, use the `visual` tab and `basic` group in `properties[]` with `params.transform` or `params.blending`. Position X/Y use canvas pixels. Resolve each source path within the project. Give each use of a shared source its own placement ID.
- Store a video placement's speed curve at `speed/basic/params.ramp`, with `offset_ticks` and 2–512 points ordered by `at_ticks`. Each point has a `rate` from 0.1× to 10× and an optional `curve` from -1 to 1. Core resolves the source time and retains the source in-point when editing the curve.
- Give each new project package an `index.html` with `<template data-clip-kind="…">`, at least one local stylesheet, and exactly one external JavaScript module from the package. Use `style.css` and `animation.js` as the package entry points. A static clip returns an empty `renderFrame()`. Use `comp`, `image`, or `video` for a visual track and `audio` for an audio track. Use a local `<audio src>` or `<video src>` in media packages. Comp is short for Composition. A Comp package contains an authored HTML/CSS/JS animation or scene. Project-local Text packages use the same frame contract.
- Store `clips/<kind>/<package>` as the local placement `source`. SFrame opens `index.html` inside that directory. Match `<kind>` to `data-clip-kind`, such as `video`, `image`, `audio`, or `comp`.
- Write `data-clip-fingerprint` on the root template of every clip package, including built-in presets. Run `sframe fingerprint <package-directory>` after creating or editing a project clip package.
- Keep video, audio, images, and fonts owned by a clip inside its package directory. Use paths relative to the file that references them, such as `./source.mp4` in HTML or `./assets/title.woff2` in CSS.
- A Comp package can include local `<video src="…" muted>` elements for its visuals. Drive their source time from `renderFrame` and wait for the frame when seeking. Place sound in an Audio Clip on a timeline audio track.
- Place `plugin:sframe.clips@1.0.0/default` on a text track. Set the editable string in `variables.content` and use the shared appearance fields such as `color` and `font_size`.
- Place `plugin:sframe.clips@1.0.0/orbit_star`, `plugin:sframe.clips@1.0.0/signal_heart`, or `plugin:sframe.clips@1.0.0/loop_arrow` on a `sticker` track above Main. Use the placement's `visual/basic` parameters for transform, opacity, or blending. The default placement is 360,000 ticks.
- Place built-in Filter clips such as `plugin:sframe.clips@1.0.0/monochrome` on `"kind": "filter"` tracks. Place built-in Effect clips such as `plugin:sframe.clips@1.0.0/bloom_pulse` on `"kind": "effect"` tracks. The placement applies the preset to the composited visuals on lower tracks during its interval. Use the corresponding `filter` or `effect` tab and `basic` group in `properties[]` for the only adjustable field, `intensity` on Filter or `speed` on Effect. Both controls display integers from 1 to 100 and default to 50. Store Filter Intensity as a factor such as `0.5` and Effect Speed as an integer such as `50`.
- To apply presets to a single Video, Image, or Comp placement, set one optional `filter` object and an ordered `effects` array under `visual/basic/params`. Each preset entry has `id`, `preset`, `enabled`, and `params`. The renderer applies enabled Effects in array order followed by the enabled Filter, then composites that placement on its track.
- Add a built-in Crossfade in `timeline.transitions` with `id`, `name`, `source: "plugin:sframe.clips@1.0.0/crossfade"`, `from_clip_id`, `to_clip_id`, and `duration_ticks`. Both placement IDs must meet on the same Visual track. The permitted sources are Image and Video using Normal blend mode. The window is centered at the cut and must fit the two placements and neighboring transitions. The default is 60,000 ticks.
- Animate a built-in preset with placement-level `animation.channels`. Use `filter/basic/intensity` for a Filter, or an `effect/basic` field supported by that Effect preset. Keyframe ticks are local to the placement. Preview and export apply the same preset at each sampled time.
- For a card in the Library panel, put `data-clip-name` and `data-clip-duration-ms` on the same template as `data-clip-kind`. The duration is a positive integer in milliseconds and applies when creating a placement. Keep extra metadata such as `description` and `tags` in `data-clip-meta`.
- SFrame derives previews for all clip types. Use the source image or Sticker artwork, video frames generated by the app, the audio waveform, or the live Comp preview. Omit `data-clip-thumbnail` and any files made solely as clip thumbnails. Keep captured verification frames outside the package and keep the media used by the clip itself.
- A Filter or Effect plugin preset can declare one `preview_images` file in its `plugin.json` entry. A Transition can declare two files in from/to order. Use PNG, JPEG, or WebP paths under `clips/`, relative to the plugin root. Presets can share a file. Omit `preview_images` for an icon-only card.
- Export `mount(root, { ticksPerSecond })` from `animation.js` and return `{ renderFrame({ timeTicks, params }) { … } }`. Query within `root` and sample animation directly at source-local ticks, which may be fractional. Return a Promise when a frame depends on asynchronous work. Each mount has its own state.
- A Text plugin preset uses the same three files. Add exactly one `data-clip-text-field="content"` element inside the template. SFrame supplies its editable content, TextParams, and system font choices. Design layout and decorations in `style.css`. Animate the wrapper by source tick in `animation.js`.
- A Text plugin preset can override formatting defaults with `text.defaults.json`, for example `{"font_size": 64, "font_weight": "bold"}`. SFrame fills omitted fields using its schema. Leave `content` to the editor. Placement overrides in `variables` take priority and Reset restores the preset default.
- Existing project-local HTML Text packages can declare `data-clip-text-schema="default"` to receive resolved TextParams in `renderFrame`. Add `data-clip-text-field="content"` to the rendered value for inline editing and preserve newlines with CSS.
- Set `volume_db`, `fade_in_ticks`, `fade_out_ticks`, and `fill_channel` as needed in `audio/basic/params` on a media placement. Fade lengths use timeline ticks, and `fill_channel` accepts `original`, `left_to_both`, or `right_to_both`.

Keep timing and track edits in `project.json`. At 1×, trimming 500 ms from a clip's beginning adds 60,000 ticks to both `start_ticks` and `media_start_ticks` and subtracts 60,000 ticks from `duration_ticks`. Keep content edits in the clip package. Set placement variables for changes that apply to one use of a shared source.

Run `sframe timeline project.json --scene <scene-id> --json`, then snapshot around the relevant clip boundaries. Export with the same `--scene` to select the scene. The CLI defaults to the first scene.

```json
{
  "version": 17,
  "id": "title-project",
  "name": "Title Project",
  "clip_plugins": [{
    "id": "sframe.clips",
    "version": "1.0.0",
    "content_sha256": "b0e242102613dde1dfc4b475dcd8358540d2bdfc87080de4503a538338990bab"
  }],
  "scenes": [{
    "id": "intro",
    "name": "Intro",
    "timeline": {
      "id": "intro-timeline",
      "name": "Intro",
      "width": 1280,
      "height": 720,
      "duration_ticks": 360000,
      "tracks": [
        {
          "id": "titles",
          "name": "Titles",
          "kind": "text",
          "clips": [{
            "id": "intro-title",
            "name": "Intro title",
            "source": "plugin:sframe.clips@1.0.0/default",
            "start_ticks": 0,
            "duration_ticks": 360000,
            "variables": { "content": "A new scene" }
          }]
        },
        { "id": "main", "name": "Main", "kind": "visual", "role": "main", "clips": [] }
      ]
    }
  }]
}
```
