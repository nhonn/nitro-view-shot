package com.margelo.nitro.viewshot

import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.PorterDuff
import android.media.ImageReader
import android.os.Handler
import android.os.SystemClock
import android.util.Log
import android.view.View
import java.util.concurrent.atomic.AtomicReference

/**
 * Draws this view and its descendants on a hardware canvas and reports the pixels on [handler].
 * Must be called on the main thread. Throws synchronously only before drawing starts; after that,
 * [onResult] is called exactly once.
 */
internal fun View.captureBitmap(handler: Handler, onResult: (Result<Bitmap>) -> Unit) {
  check(width > 0 && height > 0) { "Cannot capture a view with an empty size." }
  val reader = ImageReader.newInstance(width, height, PixelFormat.RGBA_8888, 1)
  val drawError = AtomicReference<Throwable?>(null)
  reader.setOnImageAvailableListener(
    { source ->
      val result = runCatching {
        drawError.get()?.let { throw it }
        val image = checkNotNull(source.acquireLatestImage()) { "The capture produced no image." }
        image.use {
          // TEMP: measures the pixel copy; remove once the padded vs. packed cost is known.
          val start = SystemClock.elapsedRealtimeNanos()
          val bitmap = it.toBitmap()
          val elapsedMs = (SystemClock.elapsedRealtimeNanos() - start) / 1_000_000.0
          val rowStride = it.planes[0].rowStride
          Log.d(
            "NitroViewShot",
            "toBitmap ${it.width}x${it.height} rowStride=$rowStride " +
              "padded=${rowStride != it.width * 4} took ${"%.2f".format(elapsedMs)} ms",
          )
          bitmap
        }
      }
      source.close()
      onResult(result)
    },
    handler,
  )
  try {
    val surface = reader.surface
    val canvas = surface.lockHardwareCanvas()
    try {
      canvas.drawColor(Color.TRANSPARENT, PorterDuff.Mode.CLEAR)
      canvas.clipToOutlineOf(this)
      // View.draw skips the scroll offset its parent normally applies.
      canvas.translate(-scrollX.toFloat(), -scrollY.toFloat())
      draw(canvas)
    } catch (error: Throwable) {
      drawError.set(error)
    } finally {
      surface.unlockCanvasAndPost(canvas)
    }
  } catch (error: Throwable) {
    reader.close()
    throw error
  }
}
