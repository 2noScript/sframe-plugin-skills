# Sculpt, pose and project

Import the actor helper as a Comp-local module. The helper imports bare `three` through the host import map. Use the same pinned instance everywhere. The procedural example expects Y up, front +Z and the sole at Y = 0. Left and right belong to the actor. Dimensions use stage units. The default neck pivot is at 0.94 and the center of the head at 1.26.

| API | Inputs and ownership |
| --- | --- |
| createChibiActor({id, sections, palette, dress}) | Unique actor ID. Supply chin-to-crown sections as [height, halfWidth, halfDepth, forwardOffset] in head space. The palette needs skin, coat, pants and shoes. |
| dress({head, spine, parts, joint, oval}) | Attach hair masses, brows, eyes, nose, lips, clothing seams and accessories. Use joint(parent, name, position) for pivots and oval(parent, name, position, radii, color) for rounded parts. Names must be unique per actor. Supply bespoke geometry for distinctive profiles. |
| actor.pose(sample) | Resets registered parts to the dressed pose before invoking sample(parts). Set root transforms absolutely each frame. Sample arbitrary external meshes and materials separately. |
| createChibiCamera({mode, aspect, height, distance}) | mode is "2.5d" or "3d". height is visible world height at the target plane. aspect is width divided by height. Look at the subject after positioning. |
| actor.dispose() | For standalone use, remove the actor and free helper geometry and materials. Release any custom assets separately. With createThreeRenderer let Film dispose the mounted scene once. |

Use the [hybrid surface guide](hybrid.md) for facial line work and cel fills. Position the eyes on the face surface. Interpolate the two neighboring sections at eye height. For each eye with horizontal position x, use z = forwardOffset + halfDepth × sqrt(1 − (x / halfWidth)²). Angle it toward the local normal and embed its rear. Parent eyelids, pupils and catchlights under one eye pivot. Fit the hair cap to the skull and model the back. Inspect both profiles. Adjust the rig lengths and pivots for nonstandard anatomy.

Use `actor.pose(parts => { parts.get("leftElbow").rotation.x = -bend })` for a local bend in radians. Keep wrist props parented to the wrist. For walks use a planted foot during stance and lift during swing. Do not spin planted shoes with the torso. Sample eyelids from blink envelopes, mouth shapes from aligned speech cues and accessory lag from delayed samples.

## Film integration

In animation.js import mountFilm and createThreeRenderer from sframe-film-sdk. Supply a Film shot with an opaque model node, objectId and matching Film object descriptor. The renderer setup receives scene and viewport. Return camera, models (a Map keyed by modelId with {root: actor.root}) and onFrame({frame, seconds, camera}). Use frame.shotId and source seconds to drive actor.pose and camera. Set actor.root.position from env.stageAnchors once or sample its path absolutely. Each registered model needs a unique root. A named mesh alone is not a separately selectable Film object. Use separate model roots with sampled world transforms or implement a part-aware object index when individual picking is required.

Use one mountFilm instance per placement. Await instance.renderAt(timeTicks, params, signal), forward inspectRegion and dispose the instance on teardown. Keep models and lights within the renderer's scene. Build lighting and color for the whole shot. Use a contact mesh where shadow mapping is unavailable. For a continuous lens change at distance d, vertical field of view in radians is 2 × atan(height / (2 × d)). This matches framing at the focus plane.
