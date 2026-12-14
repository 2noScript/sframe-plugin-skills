---
name: sframe-remotion-migration
description: Port a Remotion source composition to an editable SFrame project and verify its timing and rendered frames against the source. Use when the user supplies Remotion code or asks to migrate a Remotion composition.
---

# Migrate Remotion to SFrame

Deliver the migrated Remotion composition as validated [SFrame Comp Clips](../sframe-comp/references/comp-clips.md#comp-deliverables-from-creative-skills) in an editable project with `project.json` and local media. Use one Comp for the composition unless the user needs separately editable scenes or shots. For a rendered video without source code, use [sframe-reverse-video](../sframe-reverse-video/SKILL.md).

1. Identify the requested composition, effective props, dimensions, FPS, and frame count. Inspect the source entry point, lockfile, assets, fonts, and any metadata calculated from props. Use the source project's pinned render command or a supplied reference made with the same props. Prepare fixtures outside the source tree when possible.
2. Map scene and clip boundaries, overlaps, layer order, media trims, and audio cues in source frames. Follow the [Remotion mapping](references/remotion-mapping.md), the [SFrame authoring skill](../sframe-comp/SKILL.md), and the [media skill](../sframe-media/SKILL.md).
3. Port editable shots, captions, audio, and assets into Timeline placements. Use seekable Comp Clips for elements that must render together. Preserve browser libraries when the requested frame can be rendered directly and deterministically with SFrame's clock. Obtain approval before delivering a flattened render for a portion the user expects to edit, and record the affected intervals.
4. Validate each Comp, inspect the resolved Timeline, and render an SFrame reference at the source FPS and dimensions. Compare before and after each cut, at the first and final visible frames, and where interpolation, text, media trims, or audio changes. Match source props and inputs when comparing. [SFrame CLI](../sframe-cli/SKILL.md) · [Frame and audio comparison](../sframe-cli/references/frame-comparison.md)
5. Deliver the project path and report the parts that remain editable, the frames and audio checked, and any observable differences. Where a reference render or a runtime check is missing, state which verification is pending.
