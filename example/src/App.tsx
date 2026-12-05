import { useEffect, useRef, useState } from 'react'
import { ViewShotView, type ViewShotViewRef } from 'nitro-view-shot'
import { Image, Text, useColorScheme, useSafeAreaInsets, View } from 'nitro-ui-renderer'
import type { Image as NativeImage } from 'nitro-ui-renderer/hybrids'

export function App() {
  const insets = useSafeAreaInsets()
  const textColor = useColorScheme() === 'dark' ? 'white' : 'black'
  const card = useRef<ViewShotViewRef>(null)
  const [shot, setShot] = useState<NativeImage>()
  const [failure, setFailure] = useState<string>()

  useEffect(() => {
    let isMounted = true
    card.current?.capture().then(
      (image) => {
        if (isMounted) setShot(image)
      },
      (error: unknown) => {
        if (isMounted) setFailure(String(error))
      },
    )
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <View layout={{ flex: 1, gap: 12, paddingTop: insets.top + 24, paddingHorizontal: 20 }}>
      <Text fontSize={28} fontWeight="bold" color={textColor}>
        nitro-view-shot
      </Text>
      <Text color={0x666666ff}>Original</Text>
      <ViewShotView
        ref={card}
        layout={{ width: 240, height: 120, padding: 16 }}
        style={{ background: 0x4f46e5ff, cornerRadius: 16 }}
      >
        <Text color="white" fontWeight="bold">
          Captured natively
        </Text>
      </ViewShotView>
      <Text color={0x666666ff}>{failure ?? 'Capture'}</Text>
      <Image image={shot} resizeMode="contain" layout={{ width: 240, height: 120 }} />
    </View>
  )
}
