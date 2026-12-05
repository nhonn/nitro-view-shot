import { Android, iOS, type HybridObject } from 'nitro-core'
import type { Image, View } from 'nitro-ui-renderer/hybrids'

export * from '#nitro/ViewShot'

@iOS({ language: 'swift', implementation: { className: 'HybridViewShot' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridViewShot' } })
export declare class ViewShot extends HybridObject {
  /**
   * Captures the pixels that `view` and its descendants draw, at the display's pixel density.
   * Views drawn over it are left out, and parts scrolled or clipped out of sight by an ancestor are included.
   * The image is 8-bit sRGB with alpha, and its `width` and `height` are in pixels.
   * @throws Rejects with `Cannot capture a view with an empty size.` when the view has no width or height.
   */
  static capture(view: View): Promise<Image>
}
