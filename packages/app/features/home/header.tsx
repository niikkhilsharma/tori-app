'use client'

import { LivePill, Logo, XStack, YStack } from '@my/ui'
import { useSafeArea } from '../../provider/safe-area/use-safe-area'

export function AppHeader() {
  const insets = useSafeArea()

  return (
    <YStack
      bg="#F3F4EF"
      pt={insets.top + 8}
      pb={10}
      px={16}
    >
      <XStack
        items="center"
        justify="space-between"
        gap={10}
      >
        <Logo />
        <LivePill />
      </XStack>
    </YStack>
  )
}
