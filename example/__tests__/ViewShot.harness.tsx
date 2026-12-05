import { createRef, type RefObject } from 'react'
import { describe, expect, it, render } from 'nitro-ui-harness'
import { Application, View, type ViewRef } from 'nitro-ui-renderer'
import type { Image } from 'nitro-ui-renderer/hybrids'
import { ViewShot, ViewShotView, type ViewShotViewRef } from 'nitro-view-shot'

type Pixel = { r: number; g: number; b: number; a: number }
type Channels = { r: number; g: number; b: number; a: number | undefined }

const channelsByFormat: Record<string, Channels> = {
  RGBA: { r: 0, g: 1, b: 2, a: 3 },
  RGBX: { r: 0, g: 1, b: 2, a: undefined },
  BGRA: { r: 2, g: 1, b: 0, a: 3 },
  BGRX: { r: 2, g: 1, b: 0, a: undefined },
  ARGB: { r: 1, g: 2, b: 3, a: 0 },
  ABGR: { r: 3, g: 2, b: 1, a: 0 },
}

function mounted<T>(ref: RefObject<T | null>): T {
  const value = ref.current
  if (value == null) throw new Error('The ref is not mounted.')
  return value
}

/** Reads the pixel at a fraction of the image's width and height. */
function pixelAt(image: Image, fractionX: number, fractionY: number): Pixel {
  const raw = image.toRawPixelData()
  const channels = channelsByFormat[raw.pixelFormat]
  if (channels == null) throw new Error(`Unexpected pixel format ${raw.pixelFormat}.`)
  const bytes = new Uint8Array(raw.buffer)
  const x = Math.floor(raw.width * fractionX)
  const y = Math.floor(raw.height * fractionY)
  const offset = (y * raw.width + x) * 4
  const read = (channel: number | undefined) =>
    channel == null ? 255 : (bytes[offset + channel] ?? -1)
  return { r: read(channels.r), g: read(channels.g), b: read(channels.b), a: read(channels.a) }
}

describe('ViewShot', () => {
  it('captures a view and its children', async () => {
    const ref = createRef<ViewRef>()
    await render(
      <View
        ref={ref}
        layout={{ width: 40, height: 20, paddingLeft: 20 }}
        style={{ background: 0xff0000ff }}
      >
        <View layout={{ width: 20, height: 20 }} style={{ background: 0x0000ffff }} />
      </View>,
    )
    const image = await ViewShot.capture(mounted(ref))
    expect(image.width).toBeGreaterThanOrEqual(40)
    expect(image.width).toBeGreaterThan(image.height)
    expect(pixelAt(image, 0.25, 0.5)).toEqual({ r: 255, g: 0, b: 0, a: 255 })
    expect(pixelAt(image, 0.75, 0.5)).toEqual({ r: 0, g: 0, b: 255, a: 255 })
  })

  it('clips children to the rounded corners of the captured view', async () => {
    const ref = createRef<ViewRef>()
    await render(
      <View
        ref={ref}
        layout={{ width: 40, height: 40, overflow: 'hidden' }}
        style={{ cornerRadius: 20 }}
      >
        <View layout={{ width: 40, height: 40 }} style={{ background: 0xff0000ff }} />
      </View>,
    )
    const image = await ViewShot.capture(mounted(ref))
    expect(pixelAt(image, 0.02, 0.02).a).toBe(0)
    expect(pixelAt(image, 0.5, 0.5)).toEqual({ r: 255, g: 0, b: 0, a: 255 })
  })

  it('captures through ViewShotView', async () => {
    const ref = createRef<ViewShotViewRef>()
    await render(
      <ViewShotView
        ref={ref}
        layout={{ width: 20, height: 20 }}
        style={{ background: 0x00ff00ff }}
      />,
    )
    const image = await mounted(ref).capture()
    expect(pixelAt(image, 0.5, 0.5)).toEqual({ r: 0, g: 255, b: 0, a: 255 })
  })

  it('rejects for a view with an empty size', async () => {
    const ref = createRef<ViewRef>()
    await render(<View ref={ref} layout={{ width: 0, height: 0 }} />)
    await expect(ViewShot.capture(mounted(ref))).rejects.toThrow(
      'Cannot capture a view with an empty size.',
    )
  })

  // Software canvases throw on NitroUI shadows on Android; this pins the hardware path.
  const itWithShadows = Application.supportsShadows ? it : it.skip
  itWithShadows('captures a view with a box shadow', async () => {
    const ref = createRef<ViewRef>()
    await render(
      <View
        ref={ref}
        layout={{ width: 40, height: 40 }}
        style={{
          background: 0xffffffff,
          boxShadow: [{ offsetX: 0, offsetY: 2, blurRadius: 4, color: 0x00000080 }],
        }}
      />,
    )
    const image = await ViewShot.capture(mounted(ref))
    expect(pixelAt(image, 0.5, 0.5)).toEqual({ r: 255, g: 255, b: 255, a: 255 })
  })
})
