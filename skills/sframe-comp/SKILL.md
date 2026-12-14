---
name: comp
description: Create or revise a seekable SFrame Comp Clip from HTML, CSS, and JavaScript. Use for animations, scenes, visual sequences, and Comp templates, including Papercraft and captions timed inside a Comp.
---

# Create an SFrame Comp Clip

Deliver a package under `clips/comp/<id>/` containing `index.html`, `style.css`, `animation.js`, and the assets the Comp owns. Use the [Comp package contract](references/comp-clips.md) for the template metadata, graphics dependencies, media cues, and output format.

For a new Comp, run `sframe comp init <id> --name "Display name" --duration-ms <ms> --json` from the project root. Edit the files at `result.package` and use `result.source` for later Timeline placement. For an existing Comp, edit its existing package.

When the user selects a template, run `sframe comp init --template <template-id> --json` to create its editable source package. Use the exact three-digit ID from Library, including the leading zeros. For a different ID for the new clip, run `sframe comp init <clip-id> --template <template-id> --json`. The template's authored duration applies unless you set `--duration-ms`.

## Third-party libraries use a CDN

Load every third-party JavaScript library from a versioned HTTPS CDN URL. Declare the library and all remote files it imports with SHA-256 integrity in `index.html`. Reuse the same pinned URLs across Comps. Keep `animation.js` as the Comp entry. For Three.js, import `three` in that module using the HTML import map. Use this rule for new Comps, template adaptations, and the Library preview packages. [Dependency declarations](references/comp-clips.md#es-modules-with-an-html-import-map)

The skill stores graphics license notices under `references/licenses/`. Template guides and previews come from the installed template packs.

## Choose the style

- To list templates in a project, run `sframe comp templates --json` or `sframe captions templates --json`. They read enabled template packs. Older projects can also expose a pinned skill catalog. If the project has an empty catalog, install a template pack in Settings → Plugins. [Template galleries](references/template-gallery.md) Use the returned IDs when recommending templates.
- To read a guide, run the same command with the exact three-digit ID and open `result.guide`. Read linked files relative to that guide. If an ID occurs in several packs, identify the user's intended pack and pass `--pack <plugin-id>`. Use the `plugin_id` and `version` from the guide lookup with `sframe comp init --template <ID> --pack <plugin-id> --version <version>` to create from the same copy.
- Use the exact ID from the [template catalog](references/comp-templates.md) in the CLI, and read the selected template's `guidance.md`. If the user describes a style or gives a name, resolve that description to a catalog ID before calling the CLI. Use the [gallery](references/template-gallery.md) to compare previews.
- Treat the selected guide's `technique` list as required. Assign each technique to a visible layer, use the actual library or browser API in the Comp, and verify its output. Apply this rule to Library previews as well. See [the technique contract](references/comp-style-guides.md#read-the-technique-list).
- For layered paper and pop-up scenes, read the [Papercraft guide](references/papercraft.md). For other rendering approaches, choose a library using the [graphics guide](references/comp-graphics.md).
- For captions rendered inside the Comp, choose a [subtitle template](references/comp-templates.md#caption-templates) independently of the scene style. Use cue times from the final dialogue or narration.
- Before writing the scene, turn the selected guide's visual direction, layout, motion and review sections into a short list of required details and observable checkpoints. Carry those details through to the final frame. For a Library preview, follow the [preview authoring and capture workflow](references/template-previews.md).

## Author and verify the package

1. Set the requested canvas size, aspect ratio, and duration. Keep shots, characters, props, and cues that belong to one sequence inside the Comp. Make separate packages for pieces the user wants to move or trim independently.
2. Export `mount(root, { ticksPerSecond })` from `animation.js` and return a `renderFrame({ timeTicks, params })` method. Compute the complete frame from the requested source tick, with state scoped to each mount. Verify that seeking directly to a tick and returning to it from another tick produce the same result.
3. Keep authored code and clip-owned assets in the package. Follow the [media cue rules](references/comp-clips.md#place-media) for local video and audio. Load third-party JavaScript from the CDN according to the Comp contract.
4. Run `sframe fingerprint <package-directory>` after source edits and `sframe validate-comp <package-directory> --json` before adding a placement. Use the [acceptance checks](references/comp-clips.md#acceptance-checks) to verify the actual frame output in Preview and the export worker.

Return the Comp's package path and verification results. For a story, use [sframe-story](../sframe-story/SKILL.md) to develop the script and visual treatment. Use [sframe-edit](../sframe-edit/SKILL.md) for Library registration and live Timeline placement, and [sframe-cli](../sframe-cli/SKILL.md) for CLI placement, capture, and export.
