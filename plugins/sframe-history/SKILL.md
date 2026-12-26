---
name: sframe-history
description: "Plan and create SFrame animated history explainers about ancient civilizations, everyday life, archaeology, historical reconstructions and comedy. Use for tìm hiểu cổ đại, khám phá nền văn minh, một ngày thời xưa, giải mã di tích, tái dựng lịch sử, lịch sử hài hước and OverSimplified-style requests."
---

# Direct an animated history film

## Choose the question and mode

Honor an explicit mode. Otherwise choose by the viewer’s question and state the choice briefly in the outline. For a broad ancient-world request use exploration. A period alone tells you nothing about tone. Keep a serious brief serious. For an archival parallax treatment consult the enabled sframe-parallax-doc guide.

| Mode | Viewer intent | Direction |
| --- | --- | --- |
| exploration | Khám phá, tìm hiểu, how a civilization worked | [Follow one object across places](references/exploration.md) |
| daily-life | Một ngày, nhập vai, what someone experienced | [Follow one person through a task](references/daily-life.md) |
| mystery | Bí ẩn, khảo cổ, what the evidence can establish | [Compare explanations](references/mystery.md) |
| reconstruction | Tái dựng, phục dựng, how a place or mechanism might have looked or worked | [Build from surviving traces](references/reconstruction.md) |
| comedy | Hài lịch sử, deadpan dialogue, visual jokes | [Stage a mistaken prediction](references/staging.md) |

Read the linked guide for the chosen mode. For mixed requests keep one main question. For example, a day in a potter’s life told with dry humor follows daily-life with comedy timing. Continue established tone when editing an existing film.

## Choose the deliverable

For a style question explain the approach. For a script, produce a screenplay and retention review in the requested language. For narrative production, follow sframe-filmmaking and confirm approval of that revision before creating the film. A style change alone does not authorize rewriting approved narration or replacing an existing project.

Run `sframe skills list --json` and resolve enabled guides via `sframe skills path <name> --json`. Follow comp and sframe-film for production, sframe-edit for a live project and sframe-dubbing for multi-speaker work. Use SFrame as the host. No external video generator or 3D engine is required.

## Write the episode

1. Use the [historical evidence guide](references/evidence.md) before committing to dates, geography, social roles, dialogue or designs. For a research-only request give a sourced answer and stop there.
2. Open on something the viewer can see. Ask the historical question before the title. Each beat should change what the viewer can infer. Record the visible action, evidence ID, spoken cue, camera reveal and question that carries into the next shot.
3. Use a map for location, a two-shot for disagreement, a close-up for evidence and a wide shot for consequences. Return to the opening object and answer the question at the level of certainty the evidence permits.
4. In the screenplay review flag unsupported details, repetition, unexplained jumps and any reveal that arrives before its cue. Include the full spoken lines and planned visual reveals. Wait for approval of the current revision before production.

## Establish character identity before animation

Read [Character identity and continuity](references/identity.md) before drawing the cast or changing a character. For each recurring role, record a stable ID, evidence, face landmarks, body proportions, period dress and traits that must survive stylization. Preserve the supplied reference in both face and build. Simplify linework and shading. Never default the entire cast to a round head, identical eyes or one body with different costumes.

For a public figure, animate their likeness only with relevant user-uploaded source material. Otherwise tell their story through maps, objects, narration and original fictional witnesses. Distinguish a later artistic interpretation from a verified contemporary likeness. Label uncertain reconstructions on screen.

Compare the cast without hair, color, uniforms or props, then check the actual speaking and reaction poses. Correct ambiguous designs in the shared character definition before reusing them across shots. Record any missing angles or unverified traits.

## Build the world

| Layer | Direction |
| --- | --- |
| Character | Draw original flat SVG silhouettes with clear lines. Use the approved facial structure and silhouette for every angle. Keep clothing and accessories independently replaceable. Avoid copied channel designs, branding and catchphrases. |
| Acting | Use Film SDK Appearance, Rig and Behavior. Bind independently selectable eyes, brows, mouth, head, hands and prop to the actual visible artwork. Pose the listener as deliberately as the speaker. |
| Environment | Set one period landmark and a foreground object that helps answer the question. Use restrained backgrounds. Optional AI-painted settings must match the flat perspective and be labeled as illustrations. |
| Geography | Separate base terrain, dated political areas, labels, units, movement and annotations. Identify schematic maps. Never infer an exact route from two endpoints. |
| Camera | Hold a readable wide shot during setup. Cut on the glance or action. Reveal new information on the word that changes the meaning. Reserve a quick push for a reaction. Drop repeating wipes, automatic zooms and permanent title panels. |
| Audio | Assign distinct saved SFrame profiles to narrator and speaking roles. Preserve voice identity across scenes. Let the narrator yield to dialogue. Schedule the response from the measured line ending. |

## Deliver an editable Comp

Create a new package with `sframe comp init <id>` without a template for a new film. For revisions edit the authorized package. Use a complete index.html, style.css and animation.js. Keep original cast, places, maps and shot direction separate. Mount the Film SDK and expose selectable objects in the preview. SVG and DOM can carry the art. If GSAP is useful, pin a remote release per the Comp guide and drive a paused timeline from absolute Film time. Do not run an independent playback clock.

After recording, update the shot boundaries, mouth cues, captions, camera beats, Comp duration and authorized timeline placement together. Validate with `sframe validate-comp clips/comp/<id> --json`. Test a backward seek across a reveal, a mid-line restart, map readability, active speaker and listener, and the ending. Inspect the result with sound and muted. Report unverified checks. Deliver the saved Comp and use `sframe comp live <id> --json` for a requested preview. Export only on request.
