---
title: Troubleshooting
description: Fixes for install and capture problems.
---

# Troubleshooting

## The NitroUI CLI reports a nitro-core mismatch

Every module must resolve the same `nitro-core` as the SDK. `nitro-view-shot` pins `1.0.0-alpha.nightly.137.gd4793c40b8b8`, the nightly NitroUI 0.3.0 through 0.6.1 pins. If the app's NitroUI release pins another nightly, or the app has its own `nitro-core` or `nitrogen` override, align them to `.137`, then reinstall and run `bun run nitro-ui prepare`.

## `ViewShotView is not mounted.`

`capture()` ran while the `ViewShotView` was not mounted: before the first render committed, after it unmounted, or behind a condition that removed it. Capture from an event handler after the view is on screen.

## `Cannot capture a view with an empty size.`

The view has zero width or height. Check its `layout`: a view whose children are all absolutely positioned, or a flex child that shrank to nothing, has no size. Give it a size, or capture after layout.

## Children spill past rounded corners on Android

The view uses different radii per corner. Android only clips uniform-radius outlines here; see [Platform differences](./platform-differences.md#rounded-corners-on-android).

## Colors look swapped when reading pixels

Read `pixelFormat` from `toRawPixelData()`. iOS typically returns `'BGRA'` and Android `'RGBA'`. See [Using the image](./using-the-image.md#read-pixels).

## Something else

Open an issue with the [bug template](https://github.com/nhonn/nitro-view-shot/issues/new/choose), including the platform, OS version, NitroUI version and the error message.
