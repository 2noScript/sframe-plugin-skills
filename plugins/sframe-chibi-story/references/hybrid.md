# Hybrid animation for Chibi films

Plan the subject in three dimensions and design its image like a drawing. Use the user's project dimensions. The style does not prescribe a plot, lens sequence, duration, subtitle treatment or humanoid anatomy.

| Layer | Build | Reject in review |
| --- | --- | --- |
| Volume | Sculpt a recognizable skull, jaw, ears, hair masses or species-specific silhouette. Use the articulated rig in [volume](volume.md). | The same round head with different accessories, or a front portrait rotating towards camera |
| Color | Use MeshToonMaterial with a directional key, restrained fill and distinct lit and shaded values. Pick separate shadow colors for cloth, fur and skin when necessary. | Plastic reflections, overexposed faces or flat ambient light washing out the shadow boundary |
| Ink | Draw selected silhouette edges and expressive creases in a dark local hue. Use a back-face hull on closed forms or depth-tested authored strokes. At 1080p start around 2–4 output pixels for major contours and thinner inner lines. | Dark rings at every joint, flipped contours, hulls that intercept picking or inflate shadows |
| Facial drawing | Use independent filled Bézier paths for lids, brows, iris, highlights, nose, mouth and cheek accents. Parent to the correct facial patch and keep the actor's landmarks. | A single baked face, drifting eyes, aliased circles or a visible far eye through the skull |
| Set | Stage real 3D props, middle distance and background with softer contrast, bounce light and grounded contact shadows. | A distracting background competing with the eyes, floating feet, or a flat camera-facing room |
| Performance | Pose the gaze before the head turn, offset ears or hair, and change the mouth or gesture at the reaction. Preserve the contact point during camera travel. | Every actor blinking or nodding together, automatic lip flapping, or a camera move replacing acting |

## Draw directly on the model

For Three.js use the same pinned import map as the Comp. [Face ink](face-ink.js) converts a filled THREE.Shape into geometry and projects vertices onto the front surface of the section-based head. Keep the same sections array used by createChibiActor. Coordinates below are examples in head space, not a shared face. Author paths per character. Convert SVG artwork into individual paths with the correct winding and Y axis before fitting. Reuse the existing renderer and its Film object IDs.

```js
import * as T from "three"
import {createFaceInk} from "./face-ink.js"

// In dress({head}) for a character with these measured landmarks
const brow = new T.Shape()
brow.moveTo(.07,.064)
brow.quadraticCurveTo(.14,.112,.21,.068)
brow.quadraticCurveTo(.14,.09,.07,.064)
const stroke = createFaceInk({shape:brow, sections, color:0x38213e, offset:.004})
stroke.name = "brow.left"
head.add(stroke)
```

This helper fits small, filled front-facing marks. Split broad artwork into patches or use a UV-mapped face mesh for strong curvature, side profiles or non-elliptical faces. For imported heads use their authored UVs or surface attachments. Give robots a segmented light or aperture, birds a hinged beak and eyelids, cats a muzzle and whiskers. Keep depth testing active. Inspect both profiles and edit the path if it lifts or sinks.

Prepare matching neutral, blink, smile, surprise and speech shapes during mount. Select or morph them from absolute time and measured cues. Reproject moved vertices or use matching surface morph targets. Never scale a whole skull to blink. Release custom geometry and materials with the owning renderer. If using SVG as a raster texture, allocate for its largest projected size, include alpha padding and verify the actual Worker output.

## Acceptance

1. At final resolution inspect neutral front, three-quarter, profile and the tightest crop. Check ink width, contact, edge shimmer, occlusion and feature identity. Check geometry at the projected size before changing antialiasing. Do not resize the host canvas during playback.
2. Test a turn and a change of expression together. Verify that the silhouette remains stable while eyes, mouth and accessories move independently. Verify visible object selection and an off-object miss.
3. If a camera hook is requested, follow the enabled camera guide. Inspect the first frame, fastest pull-back, both sides of the reaction cut and action peak. Keep detail visible in portrait and landscape by changing staging.
4. Run the Comp and Film checks from SKILL.md. Compare the same tick in Preview and Worker, then seek away and return. Report which paths were actually inspected.
