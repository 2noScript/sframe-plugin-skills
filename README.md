# SFrame Filmmaking Skills

Use SFrame manifest v2 (`manifest_version: 2`). Declare each item in `plugin.json` with `id`, `kind` and `entry`. Omit `preview` for all skills. The ZIP contains only `plugin.json`, `LICENSE` and `plugins/`.

Version 4.1.2 removes the channel-specific guide for Kỳ. Keep recurring actors in characters/<id>/ at the project root and reference them from AGENTS.md. Copy their runtime assets into each Comp at authoring time. Existing self-contained Comps remain playable. Before updating, move any production scripts that depend on the old plugin path to the project.

This release targets [SFrame Clip API 1](https://github.com/2noScript/sframe-sdk/releases/tag/v0.1.0-dev.0). Use a matching SFrame build. Each clip uses a complete HTML document, style.css and an animation.js module with a default SFrame.defineClip export. Run `sframe validate-clip <directory> --json` before testing the rendered result.

This repository is an independently versioned third-party `skills_pack` plugin.
The [optional guides](SKILLS.md) cover style and specialist workflows. Script planning, casting, cinematography and quality checks now live in system skill `sframe-filmmaking`. Character and set continuity live in `sframe-film`. Use a system pack containing those guides.
SFrame's Settings → Plugins accepts this repository URL. Downloading a release
installs it in the user plugin store. Select the release and enable each skill
you want to use, then run
`sframe skills list --json` in a project to find its skills. Use
`sframe skills path sframe-chibi-story --pack sframe.filmmaking --json` to open a
specific guide.

System skills are distributed independently in `sframe-plugin-system-skills`.
Codex's own plugin installation is separate from SFrame's Plugin Manager.

Package locally from the SFrame workspace:

```sh
cargo run --locked -p sframe-plugins --bin sframe-pack-plugin -- plugins/sframe-plugin-skills /tmp/sframe.filmmaking-4.1.3.zip
```

## Top N countdowns

The local animal guide is now part of this general skill. For history, try “Dùng sframe-countdown viết Top 10 sự kiện làm thay đổi lịch sử nhân loại. Giải thích thứ hạng và trình kịch bản trước khi dựng.”

Enable [sframe-countdown](plugins/sframe-countdown/SKILL.md) in Settings → Skills after installing a pack containing it. Verify with `sframe skills path sframe-countdown --pack sframe.filmmaking --json`. Try “Viết Top 10 màn ngụy trang dưới biển cho YouTube 16:9, khoảng 10 phút. Nêu tiêu chí, dẫn nguồn từng loài và dừng để duyệt kịch bản.”

## Wildlife documentaries

[sframe-wildlife](plugins/sframe-wildlife/SKILL.md) covers species evidence, movement and documentary staging. After installing a pack containing this guide, enable it in Settings → Skills and verify with `sframe skills path sframe-wildlife --pack sframe.filmmaking --json`. Try “Vì sao cá biển sâu bật đèn để trốn? Viết kịch bản, dẫn nguồn theo loài và dừng để duyệt.”

## Manhua motion comics

Enable [sframe-manhua](plugins/sframe-manhua/SKILL.md) in Settings → Skills. Check with `sframe skills path sframe-manhua --pack sframe.filmmaking --json`. Try “Dùng sframe-manhua viết tập mở đầu truyện tiên hiệp về một người giữ đò. Trình kịch bản và phân tích giữ chân trước khi dựng.”

## Social psychology in 4.1.0

Enable [sframe-psychology](plugins/sframe-psychology/SKILL.md) in Settings → Skills. Check with `sframe skills path sframe-psychology --pack sframe.filmmaking --json`. Try “Dùng sframe-psychology viết phim về hai người bạn cũ ngại liên lạc. So sánh hai góc nhìn, kiểm tra nghiên cứu và dừng để duyệt kịch bản.”

## History in 4.0.0

The optional guide `sframe-history-comedy` is now [sframe-history](plugins/sframe-history/SKILL.md). This changes the lookup name. Enable the new guide in Settings → Skills and update saved prompts. Use `sframe skills path sframe-history --pack sframe.filmmaking --json` to check availability. Existing Comps keep their artwork and timing.

| Mode | Example request |
| --- | --- |
| exploration | Dùng sframe-history khám phá Ai Cập cổ đại qua hành trình của một ổ bánh. Chọn và giải thích mốc thời gian. |
| daily-life | Theo chân một người thợ gốm trong một ngày ở La Mã cổ đại. |
| mystery | Dấu vết nào giúp nhà khảo cổ đoán công dụng của một mảnh gốm? |
| reconstruction | Tái dựng một ngôi nhà cổ từ mặt bằng khai quật. Tô riêng phần giả định. |
| comedy | Dùng sframe-history chế độ comedy viết phim hài về việc tiếp tế qua sông. |

## Documentary style

[Parallax documentary](plugins/sframe-parallax-doc/SKILL.md) uses continuous 2.5D staging and hidden transitions in an editable SFrame Comp. Enable it independently of Chibi. Try “Dùng sframe-parallax-doc lên kịch bản phim tài liệu về lịch sử cầu Long Biên, dừng để duyệt kịch bản.”

## Chibi 3.1.0

[Camera hook](plugins/sframe-camera-hook/SKILL.md) directs detail, reveal and reaction with any cast. Enable it independently in Settings → Skills.

[Chibi storytelling](plugins/sframe-chibi-story/SKILL.md) defaults to [hybrid animation](plugins/sframe-chibi-story/references/hybrid.md) with drawn face details, ink contours and cel shading. It uses articulated geometry with orthographic or perspective framing. [Photo to Chibi](plugins/sframe-photo-to-chibi/SKILL.md) routes films through this volume workflow. Flat exports remain available on explicit request. Existing Comps keep their own artwork. Rebuild their actors to gain depth.

## Upgrading from 2.0.0 to 3.0.0

This is a breaking change to skill names and Chibi authoring helpers. The Clip API stays at 1. Existing Comp files are untouched.

| Previous skill | Where to look now |
| --- | --- |
| sframe-script-casting, sframe-director-cinematography, sframe-auto-qa-polish | System skill sframe-filmmaking |
| sframe-character-bible | System skill sframe-film |
| sframe-scene-builder | [Chibi scene construction](plugins/sframe-chibi-story/references/scene-builder.md) |

For new animated films, use templates as style and technique references. Build original scenes in Film SDK. Check the project's pinned system guides for face identity and the timing and delivery checks.

- [Chibi stories](plugins/sframe-chibi-story/SKILL.md) in 3.0.0 required a per-actor face with contour, hairline and feature drawing functions in `createChibiTexture`.
- [Photo to Chibi](plugins/sframe-photo-to-chibi/SKILL.md) now requires face geometry in photo traits. Update mouth layer calls to `createMouthLayerTexture(traits, mouthState)`. Rebuild related layers together and compare neutral and speaking frames with the reference.
