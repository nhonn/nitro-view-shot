---
title: Errors
description: Every message a capture can reject with.
---

# Errors

Captures reject with an `Error` whose message is one of these:

| Message                                                            | Source             | Platform | Cause                                                            |
| ------------------------------------------------------------------ | ------------------ | -------- | ---------------------------------------------------------------- |
| `ViewShotView is not mounted.`                                     | `ViewShotView`     | Both     | `capture()` was called while the `ViewShotView` was not mounted. |
| `Cannot capture a view with an empty size.`                        | `ViewShot.capture` | Both     | The view's width or height is zero.                              |
| `The capture scale must be a finite number greater than 0.`        | `ViewShot.capture` | Both     | `options.scale` is zero, negative, `NaN` or infinite.            |
| `Failed to read the captured image.`                               | `ViewShot.capture` | iOS      | The renderer produced no `CGImage`.                              |
| `Cannot capture W × H px: this device renders at most M × M px. …` | `ViewShot.capture` | Android  | The image is larger than the GPU can draw.                       |
| `The capture timed out: Android did not deliver a W × H px frame.` | `ViewShot.capture` | Android  | The GPU dropped the frame. Reported after 5 seconds.             |
| `The capture produced no image.`                                   | `ViewShot.capture` | Android  | The `ImageReader` delivered no image for the drawn frame.        |

On Android, an exception thrown while drawing the view rejects the promise with that exception.

```ts
try {
  const image = await shot.current?.capture()
} catch (error) {
  // error.message is one of the messages above
}
```

Fixes for the common ones are in [Troubleshooting](../guides/troubleshooting.md).
