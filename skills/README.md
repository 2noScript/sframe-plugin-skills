# SFrame user agent skills

Use [sframe-story](sframe-story/SKILL.md) to develop a story, approve the visual designs, and assemble a film. Use [comp](sframe-comp/SKILL.md) to create and verify a Comp Clip. Use [sframe-edit](sframe-edit/SKILL.md) to edit an open project through Editor MCP. Use [sframe-sound](sframe-sound/SKILL.md) for code-generated sound, and load the media and CLI skills when the task needs them.

Keep the `skills/` directory structure when sharing these skills so they can load their workflows and references.

SFrame Desktop uses the independently released `sframe.skills` plugin for skill updates. The in-repo tree is the authoring source; copy it into the independent `plugins/sframe-plugin-skills/skills/` checkout, bump that plugin's version, and publish its GitHub Release. Desktop does not need rebuilding for a new skill release. A project keeps its exact pinned version until `sframe skills update` is run. The fixed starter pack in `crates/core/bootstrap-skills/` is only for initial offline use.

## Creative deliverables in SFrame

When a user asks an SFrame skill to create or rebuild a finished film, scene, animation, or visual sequence for a project, deliver an editable **Comp Clip**. A complete film can use one Comp with internal shots, assets, and timed media. Use separate Comp Clips when the user needs their own Timeline placements. Storyboards, character sheets, footage, and audio can support the Comp. See the [Comp deliverable contract](sframe-comp/references/comp-clips.md#comp-deliverables-from-creative-skills).

## Install in Codex

The `sframe@sframe` plugin loads the user-facing skills directly from this directory.

```sh
codex plugin marketplace add 2noScript/sframe
codex plugin add sframe@sframe
```

Start a new Codex session and ask it to use `sframe:sframe-story` for developing a story film, `sframe:comp` for Comp authoring, or `sframe:sframe-edit` for an open SFrame project. The `comp` skill lives in `skills/sframe-comp/` and can be located in a project's pinned pack with `sframe skills path comp --json`.

For live edits, open the project in SFrame Desktop. In **Settings → MCP**, start the server, install the Codex connection under **Agent Kit configuration**, and grant **Edit** access to that project. **Read only** is enough for inspection. CLI workflows use the SFrame CLI and its render worker. [Editor MCP setup](../docs/tasks/editor-use.md#settings--mcp)

Export from an open project with **Export** in SFrame Desktop or from a saved project with `sframe render`. Use `sframe snapshot` to capture selected frames for review. [CLI workflow](sframe-cli/SKILL.md)

The [marketplace](../.agents/plugins/marketplace.json) points to the repository root. The [Codex manifest](../.codex-plugin/plugin.json) sets the listing and the skill directory. Update workflows and their references here so installed copies use the same source.

| Skill | Workflow |
| --- | --- |
| [sframe-story](sframe-story/SKILL.md) | Develop the script, approve character and set designs, create reusable assets, time shots, and assemble a story film in SFrame. |
| [sframe-edit](sframe-edit/SKILL.md) | Inspect project scenes and Library assets, edit Timeline clips through MCP, and verify the result. |
| [comp](sframe-comp/SKILL.md) | Create and verify seekable HTML/CSS/JS Comp Clips. Includes the visual and subtitle template catalogs, Papercraft and vendor libraries. |
| [sframe-media](sframe-media/SKILL.md) | Prepare and place local footage, images, fonts, and audio. |
| [sframe-sound](sframe-sound/SKILL.md) | Design and render procedural sound effects, ambience, and simple music with `sframe sound`. Includes a sound table and rain/footstep recipes. |
| [sframe-cli](sframe-cli/SKILL.md) | Validate timing, inspect snapshots, render, and check worker output. |
| [sframe-remotion-migration](sframe-remotion-migration/SKILL.md) | Port Remotion source to an editable SFrame project and verify it against the reference render. |
| [sframe-reverse-video](sframe-reverse-video/SKILL.md) | Analyze a rendered reference and rebuild its edit and motion in an editable SFrame project. |

For an Editor Comp, follow the [Comp authoring contract](sframe-comp/references/comp-clips.md) and [clip placement standard](sframe-edit/references/timeline-tracks-clips.md#timeline-projects). To author from an existing style, look up its ID and guide in the [Comp template catalog](sframe-comp/references/comp-templates.md). For standalone HTML, see the [composition example](sframe-cli/references/standalone-html.md#standalone-html-example).
