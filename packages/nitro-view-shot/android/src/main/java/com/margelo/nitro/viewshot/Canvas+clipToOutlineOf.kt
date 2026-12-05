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
internal fun Canvas.clipToOutlineOf(view: View) {
  if (!view.clipToOutline) return
  val provider = view.outlineProvider ?: return
  val outline = Outline()
  provider.getOutline(view, outline)
  val bounds = Rect()
  // Per-corner radii produce a path outline, which Android only reads back from API 33. Leave those unclipped.
  if (!outline.getRect(bounds)) return
  val path = Path()
  path.addRoundRect(RectF(bounds), outline.radius, outline.radius, Path.Direction.CW)
  clipPath(path)
}
