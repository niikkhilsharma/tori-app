'use client'

import { Button, Paragraph, YStack } from '@my/ui'
import { ChevronLeft } from '@tamagui/lucide-icons'

export function UserDetailScreen({ id, onBack }: { id: string; onBack: () => void }) {
  if (!id) {
    return null
  }
  return (
    <YStack
      flex={1}
      justify="center"
      items="center"
      gap="$4"
      bg="$background"
    >
      <Paragraph
        text="center"
        fontWeight="700"
        color="$blue10"
      >{`User ID: ${id}`}</Paragraph>
      <Button
        icon={ChevronLeft}
        onPress={onBack}
      >
        Go Home
      </Button>
    </YStack>
  )
}
