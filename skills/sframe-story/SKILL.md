---
name: sframe-story
description: Develop an idea into an SFrame story film. Use for scripts, visual approval of characters, props and sets, shot planning, and assembling animated scenes as editable Comp Clips.
---

# Develop and assemble an SFrame story

Use the brief, the approved designs, and the script as the source of truth. Stop at the requested deliverable when the user wants a concept, a script, or a storyboard. When the user asks to produce the film, deliver one [editable Comp Clip](../sframe-comp/references/comp-clips.md#comp-deliverables-from-creative-skills) with internal shots, visuals and timed media. Produce separate Comps for shots or scenes the user asks to move or trim independently. Export a video only when requested.

| Stage | Deliverable and decision |
| --- | --- |
| 1. Idea and story | Create a working `brief.json` with the audience, target duration, canvas, story beats and voice roles. Write character dialogue and reactions for scenes that need a conversation. Keep exact shot times open. [Dialogue and casting](references/story-and-script.md#write-character-dialogue) |
| 2. Visual proposal | Choose a style guide and show how the principal characters, props and sets look in it. Present the designs for approval before producing final assets or assigning exact cuts. Use visual references the user has already approved. [Visual development and approval](references/visual-development.md) |
| 3. Asset production | Build a reusable HTML/CSS/JS asset kit containing the characters, props and sets. Preview each asset on its own and prove one short action with the same code the film will use. [Asset kit and preview](references/visual-development.md#review-the-asset-kit-before-building-scenes) |
| 4. Scene frames and motion | Give each scene a distinct visual beat. Stage the character's action, reaction and contact with the set or props. Vary framing, movement and effects to fit the story. Record key poses and ticks in the brief after measuring voice and action. [Visual rhythm and variety](references/shots-and-assembly.md#plan-visual-variety-across-scenes) |
| 5. Assemble and review | Sequence the scenes inside one seekable Comp. Capture the recorded frames, inspect them against the style guide and brief, then fix and recapture any failed checks. Play conversations to check speaker changes, mouth timing, reactions and captions. [Frame review checklist](references/frame-review.md) |

An existing approved look covers the assets it identifies. Ask about a new principal character or major visual change before producing it. Leave routine poses, props covered by the chosen direction, and camera details to production. If the user is still deciding, continue with the draft script or other reversible planning and keep the visual decision pending.

Every character in the finished film is built in the Comp's HTML, CSS and JavaScript. Use HTML/CSS parts with JavaScript controlled poses, or mount Canvas or Three.js characters in the HTML stage and pose their parts in JavaScript. Concept art and image cutouts can supply the look of individual parts. The Comp owns the character's movement and samples it from `timeTicks`. [Character implementation](references/visual-development.md#build-characters-for-the-comp)

When using a Comp template, implement every technique declared by its guide in a visible layer. Load third-party JavaScript libraries from pinned HTTPS CDNs with integrity. Keep the story's own code and assets in its Comp. [Comp authoring contract](../sframe-comp/SKILL.md#third-party-libraries-use-a-cdn)

For folded-paper visuals, use the [Papercraft production guide](../sframe-comp/references/papercraft.md). If the brief names a template, look up its ID and guide in the [Comp template catalog](../sframe-comp/references/comp-templates.md) before building the kit. Use [SFrame authoring](../sframe-comp/SKILL.md) and its [graphics library guide](../sframe-comp/references/comp-graphics.md) for implementation. Use the [media skill](../sframe-media/SKILL.md) for narration and the [Editor skill](../sframe-edit/SKILL.md) for live Timeline edits.
