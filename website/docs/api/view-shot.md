---
title: ViewShot
description: The Nitro HybridObject that captures any mounted NitroUI View.
---

# ViewShot

The Nitro HybridObject behind every capture, implemented by `HybridViewShot` in Swift and Kotlin.

```ts
import { ViewShot } from 'nitro-view-shot'
```

| Member                         | Summary                                        |
| ------------------------------ | ---------------------------------------------- |
| [`ViewShot.capture`](#capture) | Captures a mounted `View` and its descendants. |

## capture

```ts
static capture(view: View, options?: CaptureOptions): Promise<Image>
```

Captures the pixels that `view` and its descendants draw, at the display's pixel density or [`options.scale`](#captureoptions). Views drawn over it are left out, and parts scrolled or clipped out of sight by an ancestor are included. The image is 8-bit sRGB with alpha, and its `width` and `height` are in pixels.

`view` is the value of a NitroUI `ViewRef`:

```ts
import { useRef } from 'react'
import type { ViewRef } from 'nitro-ui-renderer'
import { ViewShot } from 'nitro-view-shot'

const ref = useRef<ViewRef>(null)
// <View ref={ref}>…</View>

const view = ref.current
if (view != null) {
  const image = await ViewShot.capture(view)
}
```

Rejects with `Cannot capture a view with an empty size.` when the view has no width or height. See [Errors](./errors.md) for every rejection.

## CaptureOptions

```ts
interface CaptureOptions {
  scale?: number
}
```

| Field   | Type     | Default                     | Description                             |
| ------- | -------- | --------------------------- | --------------------------------------- |
| `scale` | `number` | The display's pixel density | Pixels per point in the captured image. |

With `scale: 1`, a 300-point-wide view gives a 300-pixel-wide image on every device. A lower scale also uses less memory than capturing at full size and calling `resize` on the result.

```ts
const thumbnail = await ViewShot.capture(view, { scale: 1 })
```
