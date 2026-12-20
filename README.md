# SFrame Filmmaking Skills

This release targets [SFrame Clip API 1](https://github.com/2noScript/sframe-sdk/releases/tag/v0.1.0-dev.0). Use a matching SFrame build. Each clip uses a complete HTML document, style.css and an animation.js module with a default SFrame.defineClip export. Run `sframe validate-clip <directory> --json` before testing the rendered result.

This repository is an independently versioned third-party `skills_pack` plugin.
It contains optional AI film studio workflows (script & voice casting, photo-to-chibi, chibi 3D scene builder, character bible, director cinematography, 3D chibi animation, HalfwayAnimated Shorts, auto-QA polish, reverse-video, and Remotion migration)
under `skills/`. It does not contain or replace SFrame system skills.

SFrame's Settings → Plugins accepts this repository URL. Downloading a release
installs it in the user plugin store. Select the release and enable each skill
you want to use, then run
`sframe skills list --json` in a project to find its skills. Use
`sframe skills path sframe-script-casting --pack sframe.filmmaking --json` to open a
specific guide.

SFrame's system skills stay in the main repository's `skills/` directory.
Codex's own plugin installation is separate from SFrame's Plugin Manager.

Package locally from the SFrame workspace:

```sh
cargo run --locked -p sframe-plugins --bin sframe-pack-plugin -- plugins/sframe-plugin-skills /tmp/sframe.filmmaking-1.0.1.zip
```
