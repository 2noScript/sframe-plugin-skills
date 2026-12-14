# Sound choices for the current SFrame renderer

Use this table to pick a recipe structure, then listen and adjust it. These are starting points, not claims that a procedural result sounds like a field recording.

| Requested sound | Recipe structure | Result and limit |
| --- | --- | --- |
| Rain on leaves | Two `rain` layers with `surface: leaves`, different `pan`, moderate density; optional quiet `ground` layer | Direct rain model; [example](../assets/rain-leaves.json). |
| Rain on a roof | `rain` with `surface: roof`; add a quieter `ground` layer for runoff | Direct rain model; change density for intensity. |
| Rain hitting soil | `rain` with `surface: ground` in two stereo positions | Direct rain model; does not include recorded splashes. |
| Wind or distant air | Low-gain `noise` with slow attack and release, left/right layers | Synthetic wash; no gust filter or direction automation. |
| Footsteps | Short, spaced `brown` noise and low `tone` bursts; alternate pan; optional brief `white` grit | Stylized steps; [example](../assets/footsteps.json). Surface detail is limited. |
| Knock on wood or a door | One short low `tone` plus a quieter `white` noise transient per knock | Percussive approximation; no sampled wood resonance. |
| Heartbeat or drum pulse | Pairs of low `tone` bursts with short attacks and decays | Synthetic pulse; tune spacing and pitch. |
| UI click or beep | Very short `tone`, optionally mixed with a low `noise` transient | Suitable for designed interface effects. |
| Chime or bell | Several related `sine` tones with staggered decay | Bell-like electronic tone; not an acoustic bell recording. |
| Alarm | Repeated `tone` bursts at alternating frequencies | Electronic alarm pattern; keep gain controlled. |
| Whoosh or pass-by | Overlapping `white` and `brown` noise bursts with staggered envelopes/pan | Broad synthetic sweep; no true filter or moving pitch. |
| Distant thunder | Low `brown` noise plus low `tone` bursts with long release | Rough rumble, not a natural thunder recording. |
| Simple engine hum | Layer several low `tone` frequencies and a quiet `brown` noise bed | Stationary synthetic hum; no engine acceleration or pitch automation. |
| Cartoon animal cue | A few short tones with a noise accent | An abstract character sound; do not claim it is a recognizable cat or dog recording. |
| Drone or simple music bed | Multiple quiet `tone` layers for notes and chords, with slow envelopes | Simple synthesized harmony; no instrument samples. |
| Natural cat, dog or bird calls; human voice; realistic instruments | No matching layer in recipe version 1 | Use authorized recorded media or a dedicated synthesis provider. |

For a longer environment, combine independently timed layers. Keep layer gain low enough that overlapping sounds do not hit the output clamp. Keep event timing inside `duration_seconds`; a repeatable `seed` keeps noise and rain stable across renders.
