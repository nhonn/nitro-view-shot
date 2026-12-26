---
title: Troubleshooting
description: Fixes for install and capture problems.
---

# Troubleshooting

## The NitroUI CLI reports a nitro-core mismatch

Every module must resolve the same `nitro-core` as the SDK. `nitro-view-shot` pins `1.0.0-alpha.nightly.137.gd4793c40b8b8`, the nightly NitroUI 0.3.0 through 0.8.0 pin. If the app's NitroUI release pins another nightly, or the app has its own `nitro-core` or `nitrogen` override, align them to `.137`, then reinstall and run `bun run nitro-ui prepare`.

## `ViewShotView is not mounted.`

`capture()` ran while the `ViewShotView` was not mounted: before the first render committed, after it unmounted, or behind a condition that removed it. Capture from an event handler after the view is on screen.

## `Cannot capture a view with an empty size.`

The view has zero width or height. Check its `layout`: a view whose children are all absolutely positioned, or a flex child that shrank to nothing, has no size. Give it a size, or capture after layout.

## `Cannot capture W × H px: this device renders at most …`

Android draws a capture as one GPU texture, and every GPU has a largest size. Pass a smaller [`scale`](../api/view-shot.md#captureoptions), or capture the content in parts.

## `The capture timed out`

Android dropped the drawn frame, usually because it was short of graphics memory. Try again, or pass a smaller [`scale`](../api/view-shot.md#captureoptions).

## The capture is transparent

The captured view's own `opacity` applies to the image, so a view at `opacity: 0` gives an empty one. To capture content the user can't see, keep the captured view opaque and hide it with a parent that clips it out of sight.

## The shadow of the captured view is missing

The image is exactly the size of the captured view, and an outer shadow is drawn outside it. See [Keep an outer shadow](./capturing-views.md#keep-an-outer-shadow).

## Colors look swapped when reading pixels

Read `pixelFormat` from `toRawPixelData()`. iOS typically returns `'BGRA'` and Android `'RGBA'`. See [Using the image](./using-the-image.md#read-pixels).

## Something else

Open an issue with the [bug template](https://github.com/nhonn/nitro-view-shot/issues/new/choose), including the platform, OS version, NitroUI version and the error message.
