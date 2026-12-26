package com.margelo.nitro.viewshot

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.PorterDuff
import android.media.ImageReader
import android.os.Handler
import android.view.View
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.math.roundToInt

/** How long to wait for a drawn frame. Android reports nothing when the GPU drops one. */
private const val FRAME_TIMEOUT_MS = 5_000L

/**
 * Draws this view and its descendants on a hardware canvas and reports the pixels on [handler].
 * [scale] is in pixels per point and defaults to the display density.
 * Must be called on the main thread. Either throws, or calls [onResult] exactly once.
 */
internal fun View.captureBitmap(
  scale: Double?,
  cornerRadii: FloatArray,
  handler: Handler,
  onResult: (Result<Bitmap>) -> Unit,
) {
  require(scale == null || scale.isFinite() && scale > 0) {
    "The capture scale must be a finite number greater than 0."
  }
  check(width > 0 && height > 0) { "Cannot capture a view with an empty size." }
  val ratio = if (scale == null) 1.0 else scale / resources.displayMetrics.density
  val imageWidth = (width * ratio).roundToInt().coerceAtLeast(1)
  val imageHeight = (height * ratio).roundToInt().coerceAtLeast(1)
  // Drawing a frame the GPU can't hold fails on the render thread, where nothing can catch it.
  val maxSize = RenderLimits.maxSize()
  check(maxSize == null || imageWidth <= maxSize && imageHeight <= maxSize) {
    "Cannot capture $imageWidth × $imageHeight px: this device renders at most $maxSize × $maxSize px. " +
      "Capture a smaller view or pass a smaller scale."
  }
  val reader = ImageReader.newInstance(imageWidth, imageHeight, PixelFormat.RGBA_8888, 1)
  val isSettled = AtomicBoolean(false)
  val timeout = Runnable {
    if (!isSettled.compareAndSet(false, true)) return@Runnable
    reader.close()
    val message = "The capture timed out: Android did not deliver a $imageWidth × $imageHeight px frame."
    onResult(Result.failure(IllegalStateException(message)))
  }
  reader.setOnImageAvailableListener(
    { source ->
      if (isSettled.compareAndSet(false, true)) {
        handler.removeCallbacks(timeout)
        val result = runCatching {
          val image = checkNotNull(source.acquireLatestImage()) { "The capture produced no image." }
          image.use { it.toBitmap() }
        }
        source.close()
        onResult(result)
      }
    },
    handler,
  )
  try {
    val surface = reader.surface
    val canvas = surface.lockHardwareCanvas()
    try {
      canvas.drawColor(Color.TRANSPARENT, PorterDuff.Mode.CLEAR)
      canvas.scale(imageWidth.toFloat() / width, imageHeight.toFloat() / height)
      drawAsComposited(canvas, cornerRadii)
    } catch (error: Throwable) {
      // Unlocking posts the unfinished frame. Settle first so that the listener ignores it.
      isSettled.set(true)
      throw error
    } finally {
      surface.unlockCanvasAndPost(canvas)
    }
  } catch (error: Throwable) {
    isSettled.set(true)
    handler.post { reader.close() }
    throw error
  }
  handler.postDelayed(timeout, FRAME_TIMEOUT_MS)
}

/** Draws this view with the clip and opacity that its RenderNode applies on screen and `View.draw` skips. */
private fun View.drawAsComposited(canvas: Canvas, cornerRadii: FloatArray) {
  val opacity = alpha
  val save = canvas.save()
  if (opacity < 1f) {
    canvas.saveLayerAlpha(null, (opacity * 255).roundToInt())
    // Some NitroUI views, such as those with box shadows, apply their opacity in draw() themselves.
    // Draw every view opaque into the layer so that it is applied once.
    alpha = 1f
  }
  try {
    canvas.clipToOutlineOf(this, cornerRadii)
    // View.draw skips the scroll offset its parent normally applies.
    canvas.translate(-scrollX.toFloat(), -scrollY.toFloat())
    draw(canvas)
  } finally {
    if (opacity < 1f) alpha = opacity
    canvas.restoreToCount(save)
  }
}
