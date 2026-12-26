import { useImperativeHandle, useRef, type Ref } from 'react'
import { View, type ViewProps, type ViewRef } from 'nitro-ui-renderer'
import type { Image } from 'nitro-ui-renderer/hybrids'
import { ViewShot, type CaptureOptions } from './ViewShot.nitro'

export interface ViewShotViewRef {
  /** Captures this view and its children. Rejects when the view is unmounted or has an empty size. */
  capture(options?: CaptureOptions): Promise<Image>
}

export type ViewShotViewProps = ViewProps & { ref?: Ref<ViewShotViewRef> }

/** A `View` whose ref captures what it renders. */
export function ViewShotView({ ref, ...viewProps }: ViewShotViewProps) {
  const view = useRef<ViewRef>(null)
  useImperativeHandle(
    ref,
    () => ({
      capture(options) {
        const target = view.current
        if (target == null) {
          return Promise.reject(new Error('ViewShotView is not mounted.'))
        }
        return ViewShot.capture(target, options)
      },
    }),
    [],
  )
  return <View ref={view} {...viewProps} />
}
