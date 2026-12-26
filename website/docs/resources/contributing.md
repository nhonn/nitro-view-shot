---
title: Contributing
description: Set up the repo, run checks and native tests, and work on these docs.
---

# Contributing

Bug reports, fixes and documentation improvements are welcome. Report a bug with the [bug template](https://github.com/nhonn/nitro-view-shot/issues/new/choose).

## Set up

You need [Bun](https://bun.sh) 1.5 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```bash
bun install          # links the workspace, generates bindings and prepares the example
```

| Path                                               | Contents                                                   |
| -------------------------------------------------- | ---------------------------------------------------------- |
| `packages/nitro-view-shot/src`                     | The TypeScript API and the `ViewShot.nitro.ts` Nitro spec. |
| `packages/nitro-view-shot/ios`                     | The Swift implementation.                                  |
| `packages/nitro-view-shot/android/src/main/java/…` | The Kotlin implementation.                                 |
| `example`                                          | A NitroUI app that calls the API, and the native tests.    |
| `website`                                          | This documentation site.                                   |

After changing `ViewShot.nitro.ts` or a type it uses, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request:

```bash
bun run lint
bun run format:check   # `bun run format` fixes formatting
bun run typecheck
```

Native behavior is covered by harness tests in `example/__tests__`, which run inside the example app:

```bash
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```

CI doesn't build the native code or run these tests. If you change Swift, Kotlin or the spec, run them on both platforms and say so in the pull request.

Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`.

## Pull requests

- Keep the Swift and Kotlin implementations in step. If a behavior differs between platforms, document it in the package README and on [Platform differences](../guides/platform-differences.md).
- Add an entry under `## [Unreleased]` in `packages/nitro-view-shot/CHANGELOG.md` for user-visible changes.
- Add or update harness tests for native behavior.

## Docs site

The site is a standalone Docusaurus project in `website/`, outside the root workspaces:

```bash
cd website
bun install
bun run start        # dev server with hot reload
bun run build        # production build; broken links fail it
```

The changelog page renders `packages/nitro-view-shot/CHANGELOG.md` directly.
