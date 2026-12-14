# SFrame Filmmaking Skills

This repository is an independently versioned third-party `skills_pack` plugin.
It contains optional storytelling, reverse-video, and Remotion migration workflows
under `skills/`. It does not contain or replace SFrame system skills.

SFrame's Settings → Plugins accepts this repository URL. Downloading a release
installs it in the user plugin store. Select the release and enable each skill
you want to use, then run
`sframe skills list --json` in a project to find its skills. Use
`sframe skills path sframe-story --pack sframe.filmmaking --json` to open a
specific guide.

SFrame's system skills stay in the main repository's `skills/` directory.
Codex's own plugin installation is separate from SFrame's Plugin Manager.

Package locally from the SFrame workspace:

```sh
cargo run --locked -p sframe-plugins --bin sframe-pack-plugin -- plugins/sframe-plugin-skills /tmp/sframe.filmmaking-1.0.0.zip
```
