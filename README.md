# SFrame Agent Skills

This repository is the independently versioned `sframe.skills` plugin. It contains
the end-user agent skills under `skills/`. Changes to a published skill require a
new `plugin.json` version and GitHub Release; they do not require a new Desktop
binary.

SFrame's Settings → Plugins accepts this repository URL. Downloading a release
installs it in the user plugin store. Enable the release, then run
`sframe skills update --json` from an existing project to pin it there. New
projects pin the enabled version automatically. Project-scoped skill installs
copy the exact plugin into the project.

The Desktop ships a fixed starter pack for offline project creation. A project
already pinned to the starter pack keeps using that version until explicitly
updated. Codex's own plugin installation is separate from SFrame's Plugin
Manager.

Package locally from the SFrame workspace:

```sh
cargo run --locked -p sframe-plugins --bin sframe-pack-plugin -- plugins/sframe-plugin-skills /tmp/sframe.skills-0.1.0.zip
```
