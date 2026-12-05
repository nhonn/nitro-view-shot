# nitro-view-shot

A Nitro module for [NitroUI](https://nitro-ui.com) apps, built on Nitro 1.0 (`nitro-core`) with Swift and Kotlin implementations.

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

```ts
import { ViewShot } from 'nitro-view-shot'

ViewShot.sum(1, 2) // 3
```

## API

| Method      | Result                      |
| ----------- | --------------------------- |
| `sum(a, b)` | `a + b`, computed natively. |

## Requirements

- NitroUI 0.3 or newer: iOS 16+, Android API 26+.

## Contributing

See [CONTRIBUTING.md](https://github.com/nhonn/nitro-view-shot/blob/main/CONTRIBUTING.md). Release notes are in [CHANGELOG.md](CHANGELOG.md).

## License

MIT
