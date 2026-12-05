import { useEffect, useMemo, useRef, useState } from 'react'
import { ViewShotView, type ViewShotViewRef } from 'nitro-view-shot'
import {
  Image,
  TapGestureRecognizer,
  Text,
  useColorScheme,
  useSafeAreaInsets,
  View,
  type ColorValue,
} from 'nitro-ui-renderer'
import type { Image as NativeImage } from 'nitro-ui-renderer/hybrids'

const PREVIEW_WIDTH = 300

type ButtonProps = {
  label: string
  color: ColorValue
  onPress: () => void
}

function Button({ label, color, onPress }: ButtonProps) {
  const latestOnPress = useRef(onPress)
  useEffect(() => {
    latestOnPress.current = onPress
  }, [onPress])
  const [tap] = useState(() => {
    const recognizer = new TapGestureRecognizer()
    recognizer.onTap = () => latestOnPress.current()
    return recognizer
  })
  const gestures = useMemo(() => [tap], [tap])
  useEffect(() => () => tap.dispose(), [tap])

  return (
    <View
      gestureRecognizers={gestures}
      layout={{ paddingVertical: 14, paddingHorizontal: 20, alignItems: 'center' }}
      style={{ background: color, cornerRadius: 12 }}
    >
      <Text color="white" fontWeight="bold">
        {label}
      </Text>
    </View>
  )
}

const swatches: readonly ColorValue[] = [0xef4444ff, 0xf59e0bff, 0x10b981ff, 0x3b82f6ff, 0x8b5cf6ff]

export function App() {
  const insets = useSafeAreaInsets()
  const isDark = useColorScheme() === 'dark'
  const textColor = isDark ? 'white' : 'black'
  const cards = useRef<ViewShotViewRef>(null)
  const [count, setCount] = useState(0)
  const [isCapturing, setIsCapturing] = useState(false)
  const [shot, setShot] = useState<NativeImage>()
  const [failure, setFailure] = useState<string>()

  const capture = () => {
    const target = cards.current
    if (target == null || isCapturing) return
    setIsCapturing(true)
    setFailure(undefined)
    target.capture().then(
      (image) => {
        setShot(image)
        setIsCapturing(false)
      },
      (error: unknown) => {
        setFailure(String(error))
        setIsCapturing(false)
      },
    )
  }

  return (
    <View layout={{ flex: 1 }}>
      <View
        layout={{
          flex: 1,
          gap: 16,
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
        style={{ background: isDark ? 0x111111ff : 0xf5f5f7ff }}
      >
        <Text fontSize={28} fontWeight="bold" color={textColor}>
          nitro-view-shot
        </Text>
        <Text color={0x888888ff}>The cards from the gradient to the counter are captured.</Text>

        <ViewShotView ref={cards} layout={{ gap: 16 }}>
          <View
            layout={{ padding: 20, gap: 8 }}
            style={{
              background: {
                type: 'linear-gradient',
                colors: [0x4f46e5ff, 0xdb2777ff],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 1 },
              },
              cornerRadius: 20,
            }}
          >
            <Text color="white" fontSize={20} fontWeight="bold">
              Gradient card
            </Text>
            <Text color="white">Rounded corners, gradients and text are rendered natively.</Text>
          </View>

          <View layout={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {swatches.map((color, index) => (
              <View
                key={index}
                layout={{ width: 52, height: 52 }}
                style={{ background: color, cornerRadius: 26 }}
              />
            ))}
          </View>

          <View
            layout={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 16,
            }}
            style={{ background: isDark ? 0x222222ff : 'white', cornerRadius: 16 }}
          >
            <Text fontSize={18} color={textColor}>{`Counter: ${count}`}</Text>
            <Button label="+1" color={0x10b981ff} onPress={() => setCount((value) => value + 1)} />
          </View>
        </ViewShotView>

        <View layout={{ flex: 1 }} />
        {failure == null ? null : <Text color={0xef4444ff}>{failure}</Text>}
        <Button
          label={isCapturing ? 'Capturing…' : 'Capture cards'}
          color={0x4f46e5ff}
          onPress={capture}
        />
      </View>

      {shot == null ? null : (
        <View
          layout={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          style={{ background: 0x000000cc }}
        >
          <View
            layout={{ padding: 16, gap: 12, alignItems: 'center' }}
            style={{ background: isDark ? 0x222222ff : 'white', cornerRadius: 20 }}
          >
            <Text fontWeight="bold" color={textColor}>
              {`Captured ${shot.width} × ${shot.height} px`}
            </Text>
            <Image
              image={shot}
              resizeMode="contain"
              layout={{
                width: PREVIEW_WIDTH,
                aspectRatio: shot.width / shot.height,
                borderWidth: 1,
              }}
              style={{ borderColor: 0x88888888 }}
            />
            <Button label="Close" color={0x6b7280ff} onPress={() => setShot(undefined)} />
          </View>
        </View>
      )}
    </View>
  )
}
