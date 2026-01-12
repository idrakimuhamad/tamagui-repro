import { ExternalLink } from '@tamagui/lucide-icons'
import { Anchor, H2, Paragraph, XStack, YStack } from 'tamagui'
import { ToastControl } from 'components/CurrentToast'
import { Input } from '@tamagui/input'

export default function TabOneScreen() {
  return (
    <YStack flex={1} items="center" gap="$8" px="$10" pt="$5" bg="$background">
      <H2>Tamagui + Expo</H2>

      <Input placeholder="Input with input mode" inputMode="numeric" />

      <Input
        placeholder="Input with input mode and type"
        inputMode="numeric"
        type="number"
      />
    </YStack>
  )
}
