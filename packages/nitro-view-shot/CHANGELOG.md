# Changelog

All notable changes to `nitro-view-shot` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

## [0.1.0] - 2026-12-05

### Added

- `ViewShot.capture(view)` captures the pixels a NitroUI `View` and its descendants draw, at the display's pixel density, as an 8-bit sRGB `Image` with alpha, on iOS and Android.
- `ViewShotView`, a `View` whose ref exposes `capture()` for the content it renders.

[Unreleased]: https://github.com/nhonn/nitro-view-shot/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/nhonn/nitro-view-shot/releases/tag/v0.1.0
