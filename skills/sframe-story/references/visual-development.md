# Visual development and approval

## Show what the audience will see

Pull the principal figures, recurring story props and representative sets from the script. Show a draft image or still of the proposed treatment when possible. Use the medium requested by the user. Resolve the system `comp` skill with `sframe skills path comp --json` and apply its `references/papercraft.md` when the story calls for cut paper, using its guidance on silhouette, paper layers and hinges. If the user supplies references, show how the treatment will appear with those references in the actual framing.

| Design | What to show and record |
| --- | --- |
| Character | Stable `id` and `name`, role, recognizable silhouette and palette, clothing and features, a neutral pose and a story pose, proportions, expression and gesture range. Add front or profile views when shots depend on the angle. Record the voice profile or voice direction if the character speaks. |
| Prop | Stable `id` and `name`, owner or location, scale against a hand or its environment, material and silhouette, states, contact points, and the action the prop makes possible. Show a key prop in use. |
| Set | Stable `id` and `name`, layout and entrances, foreground, action area and background, palette, lighting, recurring landmarks, and a wide view with one useful close-up. Show where characters stand, enter and interact. |

If there is an open visual choice, present a small set of meaningful alternatives and describe how each would change the film. Ask the user to approve or revise the principal character designs and the representative sets that determine the look. For a story without people, use its main object and setting. If the user has already approved a design for the requested film, reuse that decision for the same asset. Record the approved reference, version and any requested changes for each design.

When only part of the proposal is approved, continue planning the approved portions and track the remaining decisions. Draft images, layout sketches and motion samples serve the discussion. Produce final assets and assign exact shot times after the necessary designs are approved.

## Assets for production

- Create the assets identified by the approved designs. Give each asset one source of truth reused across shots, including face and costume details, relative scale, prop states and set landmarks. Keep shared working materials organized while each deliverable Comp holds the local files it needs.
- Record the neutral state and any story state changes. A prop that passes between hands needs a clear point of contact and an owner on each side of the cut. A character who enters a set needs a plausible origin, direction and destination.
- Test a representative action with the actual assets at the target aspect ratio. Inspect the start, contact or action peak, and end pose. Check silhouette, depth, hand-to-prop alignment, lighting, title and subtitle space, and whether the action reads in the time available.
- Update the design record when the user changes a significant approved feature. Carry the change through affected shots. Choose ordinary holds, small gestures and camera details within the approved direction during production.

## Review the asset kit before building scenes

Bring the actual HTML/CSS/JS characters, props and sets into a review stage. Use the same definitions, styles and local resources when composing the film. Show each character at rest and in an action pose, each important prop at its working scale, and each set with the entrances and landmarks used in the story. Show an interaction that proves the kit works together, such as a hand holding a bowl.

Record the reviewed asset IDs and any requested changes. Use those IDs when staging the first and last frames of each scene. Captured images from the review stage document the look; the reusable assets remain the source for rendering the film.

## Build characters for the Comp

Keep the character definitions and any referenced art in the Comp package. The Comp's `index.html` declares the stage and `style.css` styles it. Initialize each character from `animation.js` or a local module it imports. Reuse the same character definition by `id` across shots and create separate mutable instances in each call to `mount`.

| Renderer | How to build and pose a character |
| --- | --- |
| HTML and CSS | Assemble layered elements for the body, head, limbs and any moving facial features. Use CSS for appearance, layer order and joint origins. JavaScript sets pose and placement through styles or CSS custom properties. |
| Canvas 2D or Three.js | Mount the canvas in the HTML stage. In JavaScript, assemble the paper shapes, cutouts or meshes with joints at their attachment points. Sample poses and draw the result for the requested frame. Read the resolved system Comp skill's `references/papercraft.md` for joint mechanisms. |

Author the parts and joints the script needs, such as a wrist that holds a bowl or a head that turns to look at another character. Use drawn or generated art as reference, texture or separate cutout parts. Implement the character's actions in code. A flattened image or a prerecorded video of the character does not satisfy this requirement on its own.

In `renderFrame({ timeTicks, params })`, resolve the current shot, then set each character's pose, expression, visibility and prop contact from the requested source tick and the shot cues. Verify the opening pose, the moment of contact and the final pose. Seek back to the first tick and confirm it restores the same state. Read the resolved system Comp skill's `references/comp-clips.md` for the source clock.
