package com.margelo.nitro.viewshot

import android.graphics.PixelFormat
import android.media.ImageReader

/** The largest frame the GPU can draw. Use it on the main thread. */
internal object RenderLimits {
  private var maxSize: Int? = null

  /** The maximum width and height in pixels, or null when Android doesn't report it. */
  fun maxSize(): Int? {
    maxSize?.let { return it }
    // Only a hardware canvas knows the limit, so ask one that is a single pixel.
    val limit =
      ImageReader.newInstance(1, 1, PixelFormat.RGBA_8888, 1).use { reader ->
        val surface = reader.surface
        val canvas = surface.lockHardwareCanvas()
        try {
          minOf(canvas.maximumBitmapWidth, canvas.maximumBitmapHeight)
        } finally {
          surface.unlockCanvasAndPost(canvas)
        }
      }
    if (limit <= 1) return null
    maxSize = limit
    return limit
  }
}
