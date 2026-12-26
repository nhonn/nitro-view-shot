package com.margelo.nitro.viewshot

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.HybridImage
import com.margelo.nitro.renderer.HybridImageSpec
import com.margelo.nitro.renderer.HybridViewSpec
import com.margelo.nitro.renderer.ViewState

@Keep
@DoNotStrip
class HybridViewShot : HybridViewShotSpec() {
  companion object : HybridViewShotSpec.Companion {
    override fun capture(view: HybridViewSpec, options: CaptureOptions?): Promise<HybridImageSpec> {
      // captureBitmap either throws or reports one result, so the Promise is settled exactly once.
      val promise = Promise<HybridImageSpec>()
      try {
        val target = ViewState.of(view).view
        val cornerRadii = view.cornerRadiiInPixels(target.resources.displayMetrics.density)
        target.captureBitmap(options?.scale, cornerRadii, CaptureThread.handler) { result ->
          result.fold(
            onSuccess = { bitmap -> promise.resolve(HybridImage(bitmap)) },
            onFailure = { error -> promise.reject(error) },
          )
        }
      } catch (error: Throwable) {
        promise.reject(error)
      }
      return promise
    }
  }
}
