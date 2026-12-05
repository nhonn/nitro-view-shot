package com.margelo.nitro.viewshot

import android.os.Handler
import android.os.HandlerThread

/** Receives rendered capture buffers and copies their pixels off the main (JavaScript) thread. */
internal object CaptureThread {
  val handler: Handler by lazy {
    val thread = HandlerThread("NitroViewShot")
    thread.start()
    Handler(thread.looper)
  }
}
