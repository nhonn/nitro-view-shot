internal import NitroModules
internal import UIKit

extension UIView {
  /// Renders this view's hierarchy into an sRGB image whose size is in pixels.
  /// `scale` is in pixels per point and defaults to the display scale.
  func captureImage(scale: Double?) throws -> UIImage {
    if let scale, !scale.isFinite || scale <= 0 {
      throw RuntimeError("The capture scale must be a finite number greater than 0.")
    }
    let size = bounds.size
    guard size.width > 0, size.height > 0 else {
      throw RuntimeError("Cannot capture a view with an empty size.")
    }
    let format = UIGraphicsImageRendererFormat(for: traitCollection)
    format.opaque = false
    if let scale { format.scale = CGFloat(scale) }
    // 8 bits per channel keeps 4 bytes per pixel, like Android's ARGB_8888.
    format.preferredRange = .standard
    let renderer = UIGraphicsImageRenderer(size: size, format: format)
    let rendered = renderer.image { context in
      let area = CGRect(origin: .zero, size: size)
      let isDrawn = window != nil && drawHierarchy(in: area, afterScreenUpdates: true)
      if !isDrawn {
        // Detached views have no render-server snapshot. Core Animation draws in bounds coordinates.
        context.cgContext.translateBy(x: -bounds.origin.x, y: -bounds.origin.y)
        layer.render(in: context.cgContext)
      }
    }
    guard let cgImage = rendered.cgImage else {
      throw RuntimeError("Failed to read the captured image.")
    }
    // Scale 1 makes `Image.width` and `height` report pixels, as they do on Android.
    return UIImage(cgImage: cgImage, scale: 1, orientation: .up)
  }
}
