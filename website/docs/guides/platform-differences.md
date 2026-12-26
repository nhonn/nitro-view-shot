---
title: Platform differences
description: How iOS and Android draw a capture, and where results can differ.
---

# Platform differences

The API and the documented behavior are the same on both platforms. The native paths differ:

| Aspect                  | iOS (Swift)                                                                            | Android (Kotlin)                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Drawing                 | `UIView.drawHierarchy(in:afterScreenUpdates: true)` into a `UIGraphicsImageRenderer`   | `View.draw` on a hardware canvas backed by an `ImageReader` surface                                            |
| Threads                 | Draws on the main (JavaScript) thread; the promise is settled before `capture` returns | Draws on the main thread; copies pixels into a `Bitmap` on a background `NitroViewShot` thread                 |
| Views not in a window   | Falls back to `CALayer.render(in:)`                                                    | Same path as attached views                                                                                    |
| Rounded clipping        | The view's own clipping applies                                                        | Re-applies the view's outline clip, from `cornerRadius` and `maskedCorners` when only some corners are rounded |
| Opacity                 | Drawn by UIKit                                                                         | Re-applies the view's own opacity                                                                              |
| Largest image           | Limited by memory                                                                      | Limited by the GPU's largest texture; larger captures reject                                                   |
| Native pixel buffer     | 8-bit sRGB (`preferredRange = .standard`), scale 1 so sizes are pixels                 | `ARGB_8888` `Bitmap`                                                                                           |
| Raw pixel `pixelFormat` | Typically `'BGRA'`                                                                     | Typically `'RGBA'`                                                                                             |

## Rounded corners on Android

`View.draw(canvas)` bypasses the view's own `RenderNode`, so the library re-applies the outline clip that node would apply. When every corner is rounded, it reads the clip from the view's outline. When only some are, Android doesn't let an app read the outline back, so the library builds the clip from the view's `cornerRadius` and `maskedCorners`.

Before Android 13, the system itself doesn't clip to an outline with only some corners rounded, so a capture can be clipped where the screen isn't.

## Shadows on Android

The capture draws on a hardware canvas. NitroUI shadows throw on software canvases, so this path is what lets views with a `boxShadow` be captured. A native test covers it on devices where `Application.supportsShadows` is true.
