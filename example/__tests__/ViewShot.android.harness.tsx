import { createRef } from 'react'
import { describe, expect, it, render } from 'nitro-ui-harness'
import { View, type ViewRef } from 'nitro-ui-renderer'
import { ViewShot } from 'nitro-view-shot'

describe('ViewShot on Android', () => {
  it('rejects a capture larger than the GPU can draw', async () => {
    const ref = createRef<ViewRef>()
    await render(<View ref={ref} layout={{ width: 100, height: 10 }} />)
    const view = ref.current
    if (view == null) throw new Error('The ref is not mounted.')
    await expect(ViewShot.capture(view, { scale: 1000 })).rejects.toThrow(
      'Cannot capture 100000 × 10000 px',
    )
  })
})
