# Changelog

All notable changes to `nitro-view-shot` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

## [0.3.0] - 2026-12-26

### Added

- `ViewShot.capture(view, { scale })` and `ViewShotViewRef.capture({ scale })` set the pixels per point of the image. The default is still the display's pixel density. `CaptureOptions` is exported.

### Changed

- Android: the captured view's own `opacity` now applies to the image. Before, it was ignored unless the view also had a box shadow.
- Android: a capture larger than the GPU can draw now rejects with the size and the device's limit.
- The example app now uses NitroUI 0.8.0. The `nitro-ui-renderer` peer range `>=0.3.0` already covers it, and NitroUI 0.8.0 still pins `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`.

### Fixed

- Android: children no longer spill past the corners of a view that rounds only some of them with `maskedCorners`.
- Android: a capture whose frame the GPU drops now rejects after 5 seconds instead of never settling.
- Android: captures no longer write a timing line to the log.

## [0.2.0] - 2026-12-18

### Changed

- `nitro-core` is now pinned to `1.0.0-alpha.nightly.137.gd4793c40b8b8`, the nightly NitroUI 0.3.0 through 0.6.1 pins, so apps no longer need `overrides` for `nitro-core` and `nitrogen`.

## [0.1.0] - 2026-12-05

### Added

- `ViewShot.capture(view)` captures the pixels a NitroUI `View` and its descendants draw, at the display's pixel density, as an 8-bit sRGB `Image` with alpha, on iOS and Android.
- `ViewShotView`, a `View` whose ref exposes `capture()` for the content it renders.

[Unreleased]: https://github.com/nhonn/nitro-view-shot/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/nhonn/nitro-view-shot/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/nhonn/nitro-view-shot/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/nhonn/nitro-view-shot/releases/tag/v0.1.0
