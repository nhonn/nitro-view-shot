# Contributing

Thanks for helping improve `nitro-view-shot`. Bug reports, fixes and documentation improvements are welcome. Report a bug with the [bug template](https://github.com/nhonn/nitro-view-shot/issues/new/choose).

## Set up

You need [Bun](https://bun.sh) 1.5 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```sh
bun install          # links the workspace, generates bindings and prepares the example
```

| Path                                               | Contents                                                   |
| -------------------------------------------------- | ---------------------------------------------------------- |
| `packages/nitro-view-shot/src`                     | The TypeScript API and the `ViewShot.nitro.ts` Nitro spec. |
| `packages/nitro-view-shot/ios`                     | The Swift implementation.                                  |
| `packages/nitro-view-shot/android/src/main/java/…` | The Kotlin implementation.                                 |
| `example`                                          | A NitroUI app that calls the API, and the native tests.    |

After changing `ViewShot.nitro.ts` or a type it uses, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request. Run them before you push:

```sh
bun run lint
bun run format:check   # `bun run format` fixes formatting
bun run typecheck
```

`bun install` sets up a pre-commit hook (`.githooks/pre-commit`) that runs these three checks.

Native behaviour is covered by [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) tests in `example/__tests__`, which run inside the example app:

```sh
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```

CI doesn't build the native code or run these tests. If you change Swift, Kotlin or the spec, run them on both platforms and say so in the pull request. Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`.

## Pull requests

- Keep the Swift and Kotlin implementations in step. If a behaviour differs between platforms, document it in the package README.
- Add an entry under `## [Unreleased]` in [`packages/nitro-view-shot/CHANGELOG.md`](packages/nitro-view-shot/CHANGELOG.md) for user-visible changes.
- Add or update harness tests for native behaviour.

## Releasing

Maintainers release from `master`:

1. Move the `[Unreleased]` entries in the changelog under a new version heading and update the compare links.
2. Bump `version` in `packages/nitro-view-shot/package.json`.
3. Run the harness tests on both platforms. CI doesn't.
4. Tag the commit `vX.Y.Z` and push the tag. The [release workflow](.github/workflows/release.yml) publishes to npm and creates the GitHub release.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
