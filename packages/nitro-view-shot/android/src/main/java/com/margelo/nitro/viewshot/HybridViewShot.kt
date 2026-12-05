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
    override fun capture(view: HybridViewSpec): Promise<HybridImageSpec> {
      // The result arrives through an ImageReader callback, so the Promise is settled exactly once:
      // here for synchronous failures, otherwise in that callback.
      val promise = Promise<HybridImageSpec>()
      try {
        val target = ViewState.of(view).view
        target.captureBitmap(CaptureThread.handler) { result ->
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
