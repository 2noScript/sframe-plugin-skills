# Staging the reveal

Use the Comp's existing camera controller if it already computes deterministic fits. Otherwise copy the accompanying framing.js into the Comp and import it from the camera module. The functions are pure and have no renderer dependency.

```js
import { fitFrame, sampleReveal } from './framing.js'

export function frameHook(tick, cues, bounds, aspect) {
  const detail = fitFrame(bounds.detail, {aspect})
  const wide = fitFrame(bounds.context, {aspect, screenX: cues.contextX})
  if (tick < cues.reaction) return sampleReveal(detail, wide, tick, cues.pull, cues.settle)
  return fitFrame(bounds.reaction, {aspect})
}
```

Call inside the opening interval only. Supply integer source ticks in order pull < settle < reaction. Use the Comp clock for conversions. At the reaction tick the camera switches immediately. At release use the next shot's camera. Choose contextX below 0.5 to leave space on the right, above 0.5 to leave space on the left. Bounds are finite rectangles with left, right, bottom and top in a common camera plane, Y upward. A point needs a visible extent. Use the bounds of the eye, light or prop around it.

| Camera | Apply the returned center and height |
| --- | --- |
| Canvas 2D | Save context, translate to canvas center, scale uniformly by canvasHeight / height and translate by the negative subject center. Convert Y consistently for a downward axis. Restore after world drawing. |
| Orthographic | Set vertical half-extent to height / 2, horizontal half-extent to aspect × height / 2, zoom 1. Move camera and aim together. Update the projection matrix. |
| Perspective | At fixed vertical field of view in radians and zoom 1 use distance = height / (2 × tan(fov / 2)). Move along the viewing axis. For a lens change at fixed distance use fov = 2 × atan(height / (2 × distance)). Convert to degrees for Three.js. Update projection and world matrices. |

A plane fit is exact only at the target depth. With deep geometry project the near and far landmarks through the actual camera and widen or restage if clipped. Test the approach path for walls and foreground objects. Keep interface overlays outside camera transforms. Aim and camera position must agree with the camera used for object picking.
