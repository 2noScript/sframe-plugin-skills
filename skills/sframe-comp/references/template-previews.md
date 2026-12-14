# Build a Library preview from a Comp

Each Comp template includes a playable `preview/` package. Opening the template detail plays that package as a looping Comp in the desktop Library. The grid thumbnail shows a frame from the same Comp. The guide explains what viewers should recognize and what changes during playback. When authoring or replacing a preview, start with the guide for the exact catalog ID and a short example brief for its content slots.

## Build the landscape sample

| Decision | What to document in the template guide |
| --- | --- |
| Subject and use | Say what users can make with the style and what appears in this example. |
| Visual traits | Name the palette, material, typography, lighting, camera and foreground or background details that identify the style. Be specific enough to find each element in a frame. |
| 16:9 layout | Describe where the subject, text and secondary action go in landscape. Preserve the proportions of the subject. Reposition elements that were stacked in the portrait guide. |
| Timing | Mark the opening, each significant reveal, the chosen thumbnail frame and the final state. Describe what users should see at each checkpoint. |
| Source | Link to the sample's `index.html`, `style.css` and `animation.js` in its `preview/` folder. Describe which layers the script advances and where users can change the sample content. |

Use the guide's visual direction and implementation sections to list the distinguishing details before writing code. Convert each detail into something you can verify in at least one capture. For motion, compare the beginning and end of the indicated beat. For a material or technique, check its visible result at Library size. Load third-party JavaScript from a pinned HTTPS CDN with integrity. Keep the sample's own art and media in its package.

Apply every tag in the guide's [technique contract](comp-style-guides.md#read-the-technique-list) to a visible preview layer. Record each technique's role in the sample and check the output in both runtimes before publishing.

Build a seekable sample that lasts at most six seconds. Pick the beats that identify the style, then give the final beat enough time to read. The opening and thumbnail should show different states of the same scene. Use the template ID in the guide heading or link text so users can refer to the example in a prompt.

## Review and capture

1. Create a [Comp Clip](comp-clips.md) in a verification project. Keep the canonical sample under `temps/<template-name>/preview/` and copy it to `clips/comp/<sample-id>/` in the project for capture.
2. Run `sframe fingerprint clips/comp/<sample-id>` and `sframe validate-comp clips/comp/<sample-id> --json`. Capture the opening, a middle transition, the signature beat and the ending with `sframe snapshot --source`. Inspect a contact sheet at both working size and the actual Library thumbnail size.
3. Compare matching times from the worker and WebView. Review the visible subject, materials, text, timing and safe margins. Seek directly to the thumbnail tick and then back to it from a later tick. Compare the worker frames. Fix issues in the Comp source and recapture.
4. Export the selected frame as 640 × 360 WebP at `temps/<template-name>/thumb.webp`. In the guide, record the selected time and why that frame represents the style. Keep the sample's resolution and framing separate from the canvas of a new user's project.

From the Comp plugin checkout, run `scripts/capture_template_preview.py` to validate the authored package and capture matching 30 fps frame indexes in both runtimes. The script checks the six-second limit, 16:9 ratio, visible change over time in both runtimes and the selected worker frame before and after a seek. It writes the candidate and both sets of PNGs to a new review folder.

```sh
python3 scripts/capture_template_preview.py 020 --at 0 1.8 2.9 3.8 5.5 --select 3.8 --output /tmp/sframe-020-review
```

The command uses `sframe` for capture and `cwebp` for encoding. It needs a local desktop WebView. Review the visual checkpoints before replacing the Library image with the candidate.

Use [020 · Top-down wooden table with milk-foam art](https://github.com/2noScript/sframe-plugin-comp/blob/main/temps/top-down-wooden-table-with-milk-foam-art/guidance.md#xem-thử-mẫu-020-ở-169) as a worked example. Its frame review includes the initial crema, the heart, the evolving leaf, the finished rosetta and the serving layout.

Publish the preview source, its image and the visual checkpoints together with each new template.
