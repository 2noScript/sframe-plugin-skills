---
name: sframe-history-comedy
description: "Create original SFrame 2D animated history explainers with consistent facial likeness and body proportions, deadpan narration, character dialogue, visual jokes and animated maps. Use for lịch sử hài hước, hoạt hình lịch sử 2D, bản đồ diễn biến, or OverSimplified-style requests. Choose parallax documentary for solemn archival storytelling."
---

# Direct an animated history comedy

Tell a chain of causes through small human decisions. The narrator knows the outcome. The characters only know what has happened so far. Use the gap between those perspectives to create humor.

## Choose the deliverable

For a style question explain the approach. For a script, produce a screenplay and retention review in the requested language. For narrative production, follow sframe-filmmaking and confirm approval of that revision before creating the film. A style change alone does not authorize rewriting approved narration or replacing an existing project.

Run `sframe skills list --json` and resolve enabled guides via `sframe skills path <name> --json`. Follow comp and sframe-film for production, sframe-edit for a live project and sframe-dubbing for multi-speaker work. Use SFrame as the host. No external video generator or 3D engine is required.

## Write the episode

1. Start with a concrete contradiction the audience can see. Let a person make a confident prediction. Show the one detail they missed. Give the historical question before the title.
2. Make a ledger of dates, geography, evidence and uncertainty. Connect each claim to a reliable source and separate documented speech, paraphrase and invented dialogue. Mark reenactments and reconstructed lines for viewers. Never present an invented quote as testimony.
3. For each beat record the cause, visible choice, consequence, speaker, key word, listener reaction and next question. If deleting a joke changes the factual explanation, restate the fact clearly. Target mistaken expectations or logistics. Give casualties and persecution space without comic punctuation.
4. Switch scale when the question changes. Use a map for where and why, a two-shot for a disagreement, a detail for evidence and a wide shot for consequences. Close by revisiting the first object with a changed meaning.
5. Present the opening, full spoken lines, planned visual reveals and review of weak stretches. Keep a silent alternative for any unnecessary line. See [worked beat and direction](references/staging.md).

## Establish character identity before animation

Read [Character identity and continuity](references/identity.md) before drawing the cast or changing a character. For each recurring role, record a stable ID, evidence, face landmarks, body proportions, period dress and traits that must survive stylization. Preserve the supplied reference in both face and build. Simplify linework and shading. Never default the entire cast to a round head, identical eyes or one body with different costumes.

For a public figure, animate their likeness only with relevant user-uploaded source material. Otherwise tell their story through maps, objects, narration and original fictional witnesses. Distinguish a later artistic interpretation from a verified contemporary likeness. Label uncertain reconstructions on screen.

Compare the cast without hair, color, uniforms or props, then check the actual speaking and reaction poses. Correct ambiguous designs in the shared character definition before reusing them across shots. Record any missing angles or unverified traits.

## Build the world

| Layer | Direction |
| --- | --- |
| Character | Draw original flat SVG silhouettes with clear lines. Use the approved facial structure and silhouette for every angle. Keep clothing and accessories independently replaceable. Avoid copied channel designs, branding and catchphrases. |
| Acting | Use Film SDK Appearance, Rig and Behavior. Bind independently selectable eyes, brows, mouth, head, hands and prop to the actual visible artwork. Pose the listener as deliberately as the speaker. |
| Environment | Set one period landmark and a foreground object that carries the joke. Use restrained backgrounds. Optional AI-painted settings must match the flat perspective and be labeled as illustrations. |
| Geography | Separate base terrain, dated political areas, labels, units, movement and annotations. Identify schematic maps. Never infer an exact route from two endpoints. |
| Camera | Hold a readable wide shot during setup. Cut on the glance or action. Reveal new information on the word that changes the meaning. Reserve a quick push for a reaction. Drop repeating wipes, automatic zooms and permanent title panels. |
| Audio | Assign distinct saved SFrame profiles to narrator and speaking roles. Preserve voice identity across scenes. Let the narrator yield to dialogue. Schedule the response from the measured line ending. |

## Deliver an editable Comp

Create a new package with `sframe comp init <id>` without a template for a new film. For revisions edit the authorized package. Use a complete index.html, style.css and animation.js. Keep original cast, places, maps and shot direction separate. Mount the Film SDK and expose selectable objects in the preview. SVG and DOM can carry the art. If GSAP is useful, pin a remote release per the Comp guide and drive a paused timeline from absolute Film time. Do not run an independent playback clock.

After recording, update the shot boundaries, mouth cues, captions, camera beats, Comp duration and authorized timeline placement together. Validate with `sframe validate-comp clips/comp/<id> --json`. Test a backward seek across a reveal, a mid-line restart, map readability, active speaker and listener, and the ending. Inspect the result with sound and muted. Report unverified checks. Deliver the saved Comp and use `sframe comp live <id> --json` for a requested preview. Export only on request.
