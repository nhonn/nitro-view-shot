# nitro-view-shot

[![CI](https://github.com/nhonn/nitro-view-shot/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-view-shot/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-view-shot)](https://www.npmjs.com/package/nitro-view-shot)

A Nitro module for [NitroUI](https://nitro-ui.com) apps, built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.138`).

```sh
bun add nitro-view-shot
```

Requires `nitro-ui-renderer` 0.3.0 or later. Setup and API: [package README](packages/nitro-view-shot/README.md).

| Path                                                   | Contents                                                                                                                                                                                                                                               |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-view-shot`](packages/nitro-view-shot) | The published package: `ViewShot` spec, Swift and Kotlin implementations, Swift package and Gradle dependencies. See its [README](packages/nitro-view-shot/README.md).                                                                                 |
| [`example`](example)                                   | A NitroUI app that calls the API, and the native harness tests.                                                                                                                                                                                        |
| [`.agents/skills`](.agents/skills)                     | Nitro and NitroUI agent skills from [margelo/react-native-skills](https://github.com/margelo/react-native-skills/tree/main/skills) and [margelo/nitro-ui](https://github.com/margelo/nitro-ui/tree/main/.agents/skills), pinned in `skills-lock.json`. |

## Develop

```sh
bun install          # links the workspace and prepares the example
bun run specs        # regenerates nitrogen/generated after a spec change
bun run lint
bun run format       # or format:check in CI
bun run typecheck
bun run test:ios     # native harness tests in the example app, on a booted simulator
bun run test:android # native harness tests in the example app, on a running emulator or device
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the native tests and pull request checklist, and the [changelog](packages/nitro-view-shot/CHANGELOG.md) for releases.

The root `overrides` pin `nitro-core` and `nitrogen` to the same nightly for the whole workspace, including the NitroUI CLI that prepares the example.

## Run the example

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>
```

Restore the skills on a fresh clone with `bunx skills install`.

## License

[MIT](LICENSE)
