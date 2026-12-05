internal import NitroModules
internal import NitroUIRenderer

final class HybridViewShot: HybridViewShotSpec {
  static func capture(view: any HybridViewSpec) throws -> any Promise<any HybridImageSpec> {
    // JavaScript runs on the main thread, so UIKit is drawn right here. The Promise exists for Android.
    do {
      let uiImage = try view.view.captureImage()
      let image = try HybridImage(uiImage: uiImage)
      return .resolved(with: image)
    } catch {
      return .rejected(with: error)
    }
  }
}
