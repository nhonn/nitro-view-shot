# nitro-view-shot

Capture any [NitroUI](https://nitro-ui.com) view as a native image (screenshot) on iOS and Android, then encode it to PNG, JPEG, base64 or raw pixels. Built on Nitro 1.0 (`nitro-core`) with Swift and Kotlin implementations; the NitroUI counterpart of [`react-native-view-shot`](https://github.com/gre/react-native-view-shot).

Documentation: [nitro-view-shot.otterspark.xyz](https://nitro-view-shot.otterspark.xyz)

## Install

```sh
bun add nitro-view-shot
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources and Gradle dependencies into the Android runtime library.

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly, the same nightly NitroUI 0.3.0 through 0.8.0 pin. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, so no overrides are needed.

## Usage

Wrap the content in a `ViewShotView` and call `capture()` on its ref:

```tsx
import { useRef } from 'react'
import { Button, Text, View } from 'nitro-ui-renderer'
import { ViewShotView, type ViewShotViewRef } from 'nitro-view-shot'

export function Card() {
  const shot = useRef<ViewShotViewRef>(null)

  const save = async () => {
    const image = await shot.current?.capture()
    const png = await image?.toEncodedImageDataAsync('png')
    // png.buffer holds the encoded bytes
  }

  return (
    <View>
      <ViewShotView ref={shot} style={{ background: 'white', cornerRadius: 16 }}>
        <Text>Captured content</Text>
      </ViewShotView>
      <Button label="Capture" onPress={save} />
    </View>
  )
}
```

To capture any mounted NitroUI `View`, pass its ref value (`ViewRef`) to `ViewShot.capture`:

```ts
import { ViewShot } from 'nitro-view-shot'

const image = await ViewShot.capture(view) // view: ViewRef from useRef<ViewRef>(null).current
```

## API

| Symbol                              | Result                                                                                                               |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `ViewShot.capture(view, options?)`  | `Promise<Image>` of the pixels `view` and its descendants draw.                                                      |
| `ViewShotView`                      | A `View` that takes every `ViewProps`; its ref is a `ViewShotViewRef`.                                               |
| `ViewShotViewRef.capture(options?)` | `Promise<Image>` of the `ViewShotView` and its children. Rejects with `ViewShotView is not mounted.` when unmounted. |
| `CaptureOptions`                    | `{ scale?: number }`: pixels per point in the image. Defaults to the display's pixel density.                        |

The result is a `nitro-ui-renderer` `Image`: read `width` and `height` in pixels, or convert it with `toEncodedImageDataAsync('png' | 'jpg', quality?)`, `toBase64Async(...)` or `toRawPixelDataAsync()`.

Capture behavior:

- Renders at the display's pixel density, or at `scale` pixels per point, as 8-bit sRGB with alpha.
- The image is exactly the view's size, so the view's own outer shadow is cut off. Capture a padded wrapper to keep it.
- Includes only the view's own subtree: views drawn over it are left out.
- Includes parts an ancestor scrolls or clips out of sight; the view's own clipping, such as rounded corners, and its own opacity apply.
- Rejects with `Cannot capture a view with an empty size.` when the view has no width or height.

## Requirements

- NitroUI 0.3 or newer: iOS 16+, Android API 26+.

## Contributing

See [CONTRIBUTING.md](https://github.com/nhonn/nitro-view-shot/blob/master/CONTRIBUTING.md). Release notes are in [CHANGELOG.md](CHANGELOG.md).

## License

MIT
