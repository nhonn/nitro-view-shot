# nitro-view-shot

Capture [NitroUI](https://nitro-ui.com) views as native images on iOS and Android. Built on Nitro 1.0 (`nitro-core`) with Swift and Kotlin implementations.

## Install

```sh
bun add nitro-view-shot
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources and Gradle dependencies into the Android runtime library.

The package depends on `nitro-core` `1.0.0-alpha.nightly.138.g43e09c161101` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, so an app whose NitroUI release pins another nightly (NitroUI 0.3.0 pins `.137`) must override both packages in its `package.json`:

```json
"overrides": {
  "nitro-core": "1.0.0-alpha.nightly.138.g43e09c161101",
  "nitrogen": "1.0.0-alpha.nightly.138.g43e09c161101"
}
```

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

| Symbol                      | Result                                                                                                               |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `ViewShot.capture(view)`    | `Promise<Image>` of the pixels `view` and its descendants draw.                                                      |
| `ViewShotView`              | A `View` that takes every `ViewProps`; its ref is a `ViewShotViewRef`.                                               |
| `ViewShotViewRef.capture()` | `Promise<Image>` of the `ViewShotView` and its children. Rejects with `ViewShotView is not mounted.` when unmounted. |

The result is a `nitro-ui-renderer` `Image`: read `width` and `height` in pixels, or convert it with `toEncodedImageDataAsync('png' | 'jpg', quality?)`, `toBase64Async(...)` or `toRawPixelDataAsync()`.

Capture behavior:

- Renders at the display's pixel density, as 8-bit sRGB with alpha.
- Includes only the view's own subtree: views drawn over it are left out.
- Includes parts an ancestor scrolls or clips out of sight; the view's own clipping, such as rounded corners, applies.
- Rejects with `Cannot capture a view with an empty size.` when the view has no width or height.

## Requirements

- NitroUI 0.3 or newer: iOS 16+, Android API 26+.

## Contributing

See [CONTRIBUTING.md](https://github.com/nhonn/nitro-view-shot/blob/main/CONTRIBUTING.md). Release notes are in [CHANGELOG.md](CHANGELOG.md).

## License

MIT
