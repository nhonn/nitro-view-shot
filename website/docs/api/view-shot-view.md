---
title: ViewShotView
description: A View whose ref captures what it renders.
---

# ViewShotView

A NitroUI `View` whose ref captures what it renders.

```ts
import { ViewShotView, type ViewShotViewRef } from 'nitro-view-shot'
```

| Member                              | Summary                                             |
| ----------------------------------- | --------------------------------------------------- |
| [`ViewShotView`](#component)        | Component; renders a `View` with every `ViewProps`. |
| [`ref.capture(options?)`](#capture) | Captures the view and its children as an `Image`.   |

## Component

```ts
function ViewShotView(props: ViewShotViewProps): JSX.Element

type ViewShotViewProps = ViewProps & { ref?: Ref<ViewShotViewRef> }
```

Renders a `View` from `nitro-ui-renderer` and forwards every prop except `ref` to it. Use `layout`, `style` and children exactly as on `View`. The `ref` receives a [`ViewShotViewRef`](./types.md#viewshotviewref) instead of a `ViewRef`.

```tsx
const shot = useRef<ViewShotViewRef>(null)

<ViewShotView ref={shot} layout={{ gap: 16 }} style={{ background: 'white' }}>
  {children}
</ViewShotView>
```

## capture()

```ts
capture(options?: CaptureOptions): Promise<Image>
```

Captures this view and its children through [`ViewShot.capture`](./view-shot.md). Takes the same [`CaptureOptions`](./view-shot.md#captureoptions) and resolves to a `nitro-ui-renderer` `Image`.

Rejects with:

| Message                                     | When                             |
| ------------------------------------------- | -------------------------------- |
| `ViewShotView is not mounted.`              | The view is not mounted.         |
| `Cannot capture a view with an empty size.` | The view has no width or height. |

See [Errors](./errors.md) for every rejection.
