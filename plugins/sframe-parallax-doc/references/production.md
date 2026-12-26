# Documentary production sheet

Record project, scene, canvas, fps, language, question, approved revision, intended length and measured end. Keep editorial notes outside the hashed package.

| Beat | In/out ticks | Evidence | Near / subject / far | Entry → exit | Spoken cue / accent |
| --- | --- | --- | --- | --- | --- |
| A | 0–480000 | Illustrative study | Door jamb / notebook / window | Spine → page edge | “Một trang giấy”, trang |
| B | 420000–960000 | Illustrative study | Fold / ink path / desk | Page edge → route end | “Dấu mực còn đây”, mực |

At 120000 ticks/s these beats overlap by half a second. Their union lasts eight seconds. Use the same source clock in both worlds. Schedule voice once. Split into separate clips only when needed and pass camera pose, velocity, matte and grain phase across a fully covered boundary.

## Voice

Use an approved recording or authorized profile. Check installed CLI options first.

```sh
sframe audio synthesize --profile-id <profile-id> --text "<approved line>" --output take.wav --json
sframe audio transcribe take.wav --language vi --json
```

Compare transcript and recording. If only phrase times exist, mark emphasis onsets by listening. Do not infer word alignment from letter counts. Convert to source ticks once. Include lead-in and tails. For a fixed runtime revise the script and remeasure. Keep narrative emphasis separate from accessible subtitles.

## Inventory

Record layer ID, source path, attribution, rights, date, place, archival or illustrative status, crop, depth, focal point, occlusion boundary and maximum magnification. Verify dates, quotations, routes and boundaries against primary sources. Keep original evidence. Fill the background behind every extracted subject using separate artwork. Inspect hands, railings and hair on both light and dark backgrounds. Match light direction, perspective and horizon. Reserve room for typography and enough bleed for extreme moves. Restage vertically in portrait. If evidence is missing, report it and propose a labeled diagram.

## Delivery

- [ ] Confirm narrative approval, factual sources, rights, reconstruction labels and measured voice timing.
- [ ] Run `sframe fingerprint <package>`, `sframe validate-comp <package> --json` and the installed Film integration and delivery checks.
- [ ] After placement run `sframe snapshot . --scene <scene> --ticks <comma-separated-ticks> --output <dir> --json`. Before placement use the CLI source route. Keep captures outside the package.
- [ ] Inspect frame zero, last visible tick, both sides of each swap, seam midpoint, maximum crop, letter onset and final hold. Check uncovered corners, accented text, speed jumps and occlusion in motion.
- [ ] Seek A → B → A. Compare camera, mask, grain and type. Test visible object selection and an empty point. Compare Preview with Worker and report untested paths.
- [ ] Check first and last spoken words per section and listen for duplicated narration. For a requested preview return the complete URL from `sframe comp live <id> --json`.
