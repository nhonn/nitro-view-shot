package com.margelo.nitro.viewshot

import android.graphics.Bitmap
import android.media.Image
import java.nio.ByteBuffer

/** Copies plane 0 of an RGBA_8888 image into an ARGB_8888 bitmap, dropping any row padding. */
internal fun Image.toBitmap(): Bitmap {
  val plane = planes[0]
  val buffer = plane.buffer
  val rowBytes = width * 4
  val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
  if (plane.rowStride == rowBytes) {
    buffer.rewind()
    bitmap.copyPixelsFromBuffer(buffer)
    return bitmap
  }
  val packed = ByteBuffer.allocateDirect(rowBytes * height)
  for (row in 0 until height) {
    val start = row * plane.rowStride
    buffer.limit(start + rowBytes)
    buffer.position(start)
    packed.put(buffer)
  }
  packed.rewind()
  bitmap.copyPixelsFromBuffer(packed)
  return bitmap
}
