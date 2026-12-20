---
name: sframe-reverse-video
description: Analyze a reference video and rebuild it as an editable SFrame project with verified shot timing, layers, and audio. Use when the primary input is a rendered video and the user asks to reconstruct its edit or motion.
---

When delivering a Comp, read the system `comp` skill via `sframe skills path comp --json`. Start with `sframe comp init` and keep its Clip API 1 HTML, pinned SDK and stylesheet. Export `SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })` as the default module definition. Keep each placement’s state in the return value of `mount`. Drive `renderFrame({ state, timeTicks, params })` from source time. Run `sframe fingerprint <directory>` and `sframe validate-comp <directory> --json` before preview.

# Rebuild a reference video in SFrame

Use the supplied or authorized reference. Deliver the rebuilt sequence as validated SFrame Comp Clips in an editable project. Resolve the system Comp contract with `sframe skills path comp --json`. Use one Comp for a single sequence unless the user needs independently editable pieces. When a Remotion source composition is available and the task is to port it, use [sframe-remotion-migration](../sframe-remotion-migration/SKILL.md).

1. Probe the source streams and create a shot and layer breakdown. Record video time origin, canvas, frame rate, duration, and audio start. Mark hard cuts, transitions, text changes, and visible movement using consecutive frames around uncertain boundaries. [Reference analysis](references/reference-analysis.md)
2. Identify what can be authored directly and what requires a supplied or authorized asset. Give independently editable shots, captions, graphics, and sound their own placements. Use Comp Clips for coordinated layout and motion. When provenance, source layers, or text are uncertain, report the uncertainty and name any portion kept as source footage. Resolve the system `comp` and `sframe-media` skills with `sframe skills path <name> --json`.
3. Rebuild with the measured timing. Preserve intentional overlaps, layer order, and audio sync. For an existing open project, resolve the system `sframe-edit` skill for Editor MCP changes. For a new project, read `references/timeline-tracks-clips.md` beside that skill.
4. Render with the reference canvas and target frame rate. Inspect both sides of each confirmed cut, compare layer entrances and exits, and review the audio against the reference. Use per-frame comparison when visual fidelity matters and report any timing alignment or normalization used. Resolve system `sframe-cli` and its `references/frame-comparison.md` with `sframe skills path sframe-cli --json`.
5. Deliver the editable project and a concise reconstruction summary covering rebuilt layers, reused media, approximations, and verification results. When the brief calls for an export, include the rendered file.
