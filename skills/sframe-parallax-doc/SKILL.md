---
name: sframe-parallax-doc
description: "Create cinematic SFrame 2.5D documentaries, archive explainers and historical biographies in the parallax-doc style. Use for phim tài liệu lịch sử, ảnh tư liệu nhiều lớp, camera liền mạch, invisible transitions, narrated type with one red word and distressed film grain."
---

# Direct a continuous documentary

Treat the film as one camera discovering evidence. Let a detail lead the viewer from one setting to the next without a visible cut. Adapt to the subject, language, duration and canvas. This style is independent of Chibi and vertical Shorts.

## Route the request

- For planning or analysis, deliver the requested breakdown and stop at that stage. For a supplied reference compare successive frames around joins. Distinguish observations from inferred techniques. Use an enabled sframe-reverse-video skill for deeper analysis.
- For production run `sframe skills list --json` and resolve `sframe skills path <name> --json` for comp, sframe-film, sframe-filmmaking and sframe-cli. Follow their current contracts. Use sframe-edit for a live project and sframe-dubbing for dialogue.
- If combining with a camera hook, start close, pull back to reveal context and pass through a meaningful opening. Replace abrupt reaction cuts with a focus change or a foreground pass.
- For narrative work present the current script, retention review, factual sources and proposed visual evidence for explicit approval before production. Attribute disputed claims. Label reconstructions and never present generated illustrations as archival evidence.

## Build in this order

1. Establish a question. Open on a physical clue, develop the prevailing interpretation, reveal a verified complication and return to the clue with its meaning changed. Maintain the [production sheet](references/production.md) outside the package.
2. Measure approved narration, pauses and overlaps before setting duration. Time emphasis to spoken words. Use authored beats for a silent study. Reconcile the cut after each retake.
3. Initialize a fresh film once with `sframe comp init <id> --name "<title>" --duration-ms <measured-ms> --json`. Preserve the SDK host, Clip API 1 root, style.css and animation.js. Templates provide style and technique only. Preserve user edits on revisions.
4. Select a [visual block and hand-off](references/blocks.md) for each beat. Stage three to five depth planes where the material supports them. Prove the first join before expanding the sequence.
5. Use the pinned Film SDK and its import map. Bind visible subjects such as maps, documents and portraits to Film object IDs. Share a tick-driven camera across layers. Apply the print treatment inside the Comp using [runtime and typography](references/runtime.md) and optional [helpers](references/parallax.js).
6. Run the [delivery checks](references/production.md). Return the editable package, measured duration, sources and checks actually performed. Export only on request.

Adapted from [Sanskar Prajapati's parallax-doc](https://github.com/sanskarprajapati/parallax-doc/tree/6580f0a) under the [MIT notice](references/upstream-license.txt). The SFrame version runs without the upstream shell renderer, image provider or example project.
