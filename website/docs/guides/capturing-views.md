---
title: Capturing views
description: What a capture includes, and the two ways to start one.
---

# Capturing views

There are two entry points. Both resolve to the same `nitro-ui-renderer` `Image`.

| Entry point                                                  | Use it when                                               |
| ------------------------------------------------------------ | --------------------------------------------------------- |
| [`ViewShotView`](../api/view-shot-view.md) + `ref.capture()` | You own the content and can wrap it.                      |
| [`ViewShot.capture(view)`](../api/view-shot.md)              | You already hold a `ViewRef` to a mounted NitroUI `View`. |

`ViewShotView` is a thin wrapper: it renders a `View`, keeps its `ViewRef`, and its `capture()` calls `ViewShot.capture` on it.

## What ends up in the image

- **The view and its descendants.** The capture starts at the target view and draws its subtree.
- **Not what is drawn over it.** Sibling views, overlays or modals on top of the target are left out.
- **Hidden parts of the subtree.** Parts an ancestor scrolls or clips out of sight are included, so a view half off-screen in a scroll container is captured whole.
- **The view's own clipping.** A rounded view with `overflow: 'hidden'` clips its children to its corners, and pixels outside the corners stay transparent.
- **Backgrounds and shadows.** Backgrounds, gradients, rounded corners, text and box shadows are rendered natively. The image is exactly the view's size, so [the view's own outer shadow is cut off](#keep-an-outer-shadow).
- **The view's own opacity.** A view at `opacity: 0.5` gives a half-transparent image.

## Size and color

The image renders at the display's pixel density: a 300-point-wide view on a 3× screen gives a 900-pixel-wide image. `image.width` and `image.height` are always in pixels on both platforms.

Pass `scale` to choose the pixels per point yourself. With `scale: 1` the same view gives the same image size on every device, and a thumbnail doesn't need a full-size capture first:

```ts
const thumbnail = await shot.current?.capture({ scale: 1 })
```

Pixels are 8-bit sRGB with alpha. Areas the view does not paint stay transparent; give the view a `background` if you need an opaque image (JPEG has no alpha).

## Keep an outer shadow

A shadow is drawn outside the view that has it. Capture a wrapper with enough padding instead of the view itself:

```tsx
<ViewShotView ref={shot} layout={{ padding: 24 }}>
  <View
    style={{
      background: 'white',
      cornerRadius: 16,
      boxShadow: [{ offsetX: 0, offsetY: 4, blurRadius: 12, color: 0x00000040 }],
    }}
  >
    {children}
  </View>
</ViewShotView>
```

## Capture everything in a scroll view

Capturing a `ScrollView` gives only the part that is visible. To get all of its content, put the `ViewShotView` inside:

```tsx
<ScrollView layout={{ flex: 1 }}>
  <ViewShotView ref={shot}>{children}</ViewShotView>
</ScrollView>
```

A `List` only mounts the rows near the screen, so it can't be captured whole. Very long content can be larger than an Android GPU can draw, in which case the capture [rejects](../api/errors.md); pass a smaller `scale`.

## Capturing from an event

A capture is asynchronous. Guard against double taps and surface failures, as the [example app](../resources/example-app.md) does:

```tsx
const capture = () => {
  const target = cards.current
  if (target == null || isCapturing) return
  setIsCapturing(true)
  setFailure(undefined)
  target.capture().then(
    (image) => {
      setShot(image)
      setIsCapturing(false)
    },
    (error: unknown) => {
      setFailure(String(error))
      setIsCapturing(false)
    },
  )
}
```

## Empty views

A view with zero width or height cannot be captured: the promise rejects with `Cannot capture a view with an empty size.` Wait until layout has given the view a size, for example by capturing from a user action rather than on mount. See [Errors](../api/errors.md).

With NitroUI 0.8.0 or newer, `useViewSize()` reports when a view has a size. Use it to capture without a user action. `ViewShotView`'s ref only exposes `capture()`, so measure a view inside it:

```tsx
import { View, useViewSize } from 'nitro-ui-renderer'

const shot = useRef<ViewShotViewRef>(null)
const { ref, size } = useViewSize()

useEffect(() => {
  if (size === undefined || size.width === 0 || size.height === 0) return
  shot.current?.capture().then(setImage, onError)
}, [size])

// <ViewShotView ref={shot}><View ref={ref}>{children}</View></ViewShotView>
```

This captures again whenever the size changes. A size doesn't mean that remote images have loaded.
