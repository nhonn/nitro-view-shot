package com.margelo.nitro.viewshot

import android.graphics.Canvas
import android.graphics.Outline
import android.graphics.Path
import android.graphics.Rect
import android.graphics.RectF
import android.view.View

/**
 * Applies the outline clip of [view] that its own RenderNode would apply. `View.draw(canvas)` bypasses
 * that RenderNode, so without this, children of a rounded `overflow: 'hidden'` view spill past its corners.
 */
internal fun Canvas.clipToOutlineOf(view: View, cornerRadii: FloatArray) {
  if (!view.clipToOutline) return
  val provider = view.outlineProvider ?: return
  val outline = Outline()
  provider.getOutline(view, outline)
  val bounds = Rect()
  val path = Path()
  if (outline.getRect(bounds)) {
    path.addRoundRect(RectF(bounds), outline.radius, outline.radius, Path.Direction.CW)
  } else {
    // Rounding only some corners makes a path outline, which Android doesn't let us read back.
    val area = RectF(0f, 0f, view.width.toFloat(), view.height.toFloat())
    path.addRoundRect(area, cornerRadii, Path.Direction.CW)
  }
  clipPath(path)
}
