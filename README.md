# SFrame Filmmaking Skills

This release targets [SFrame Clip API 1](https://github.com/2noScript/sframe-sdk/releases/tag/v0.1.0-dev.0). Use a matching SFrame build. Each clip uses a complete HTML document, style.css and an animation.js module with a default SFrame.defineClip export. Run `sframe validate-clip <directory> --json` before testing the rendered result.

This repository is an independently versioned third-party `skills_pack` plugin.
The [eight optional guides](skills/README.md) cover style and specialist workflows. Script planning, casting, cinematography and quality checks now live in system skill `sframe-filmmaking`. Character and set continuity live in `sframe-film`. Use a system pack containing those guides.
SFrame's Settings → Plugins accepts this repository URL. Downloading a release
installs it in the user plugin store. Select the release and enable each skill
you want to use, then run
`sframe skills list --json` in a project to find its skills. Use
`sframe skills path sframe-chibi-story --pack sframe.filmmaking --json` to open a
specific guide.

SFrame's system skills stay in the main repository's `skills/` directory.
Codex's own plugin installation is separate from SFrame's Plugin Manager.

Package locally from the SFrame workspace:

```sh
cargo run --locked -p sframe-plugins --bin sframe-pack-plugin -- plugins/sframe-plugin-skills /tmp/sframe.filmmaking-3.1.0.zip
```

## Documentary style

[Parallax documentary](skills/sframe-parallax-doc/SKILL.md) uses continuous 2.5D staging and hidden transitions in an editable SFrame Comp. Enable it independently of Chibi. Try “Dùng sframe-parallax-doc lên kịch bản phim tài liệu về lịch sử cầu Long Biên, dừng để duyệt kịch bản.”

## Chibi 3.1.0

[Camera hook](skills/sframe-camera-hook/SKILL.md) directs detail, reveal and reaction with any cast. Enable it independently in Settings → Skills.

[Chibi storytelling](skills/sframe-chibi-story/SKILL.md) defaults to [hybrid animation](skills/sframe-chibi-story/references/hybrid.md) with drawn face details, ink contours and cel shading. It uses articulated geometry with orthographic or perspective framing. [Photo to Chibi](skills/sframe-photo-to-chibi/SKILL.md) routes films through this volume workflow. Flat exports remain available on explicit request. Existing Comps keep their own artwork. Rebuild their actors to gain depth.

## Upgrading from 2.0.0 to 3.0.0

This is a breaking change to skill names and Chibi authoring helpers. The Clip API stays at 1. Existing Comp files are untouched.

| Previous skill | Where to look now |
| --- | --- |
| sframe-script-casting, sframe-director-cinematography, sframe-auto-qa-polish | System skill sframe-filmmaking |
| sframe-character-bible | System skill sframe-film |
| sframe-scene-builder | [Chibi scene construction](skills/sframe-chibi-story/references/scene-builder.md) |

For new animated films, use templates as style and technique references. Build original scenes in Film SDK. Check the project's pinned system guides for face identity and the timing and delivery checks.

- [Chibi stories](skills/sframe-chibi-story/SKILL.md) in 3.0.0 required a per-actor face with contour, hairline and feature drawing functions in `createChibiTexture`.
- [Photo to Chibi](skills/sframe-photo-to-chibi/SKILL.md) now requires face geometry in photo traits. Update mouth layer calls to `createMouthLayerTexture(traits, mouthState)`. Rebuild related layers together and compare neutral and speaking frames with the reference.

[Animated history comedy](skills/sframe-history-comedy/SKILL.md) pairs flat original characters, visual jokes and animated maps. Try “Dùng sframe-history-comedy viết kịch bản 90 giây giải thích vì sao đường tiếp tế quan trọng. Dừng để tôi duyệt.”
