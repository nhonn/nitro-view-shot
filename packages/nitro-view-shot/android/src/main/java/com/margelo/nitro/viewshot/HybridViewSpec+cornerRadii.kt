package com.margelo.nitro.viewshot

import com.margelo.nitro.renderer.Corner
import com.margelo.nitro.renderer.HybridViewSpec

/** The x and y radius of each corner in the order `Path.addRoundRect` takes them. */
internal fun HybridViewSpec.cornerRadiiInPixels(density: Float): FloatArray {
  val radius = (cornerRadius * density).toFloat()
  val rounded = maskedCorners
  val corners = arrayOf(Corner.TOPLEFT, Corner.TOPRIGHT, Corner.BOTTOMRIGHT, Corner.BOTTOMLEFT)
  return FloatArray(8) { index -> if (corners[index / 2] in rounded) radius else 0f }
}
