---
title: Installation
description: Add nitro-view-shot to a NitroUI app.
---

# Installation

```bash
bun add nitro-view-shot
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build, and links its Kotlin sources and Gradle dependencies into the Android runtime library. There is no manual native setup.

## Peer dependencies

| Package             | Range      |
| ------------------- | ---------- |
| `nitro-ui-renderer` | `>=0.3.0`  |
| `react`             | `>=19.0.0` |

## Pin nitro-core

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK; NitroUI 0.3.0 through 0.7.0 pin the same nightly, so no overrides are needed.

## Next

[Quick start](./quick-start.md): capture a view and encode it as PNG.
