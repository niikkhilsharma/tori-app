'use client'

import { YStack } from '@my/ui'
import { BottomBar } from './bottom-bar'
import { AppHeader } from './header'

export function HomeScreen(_props: { onLinkPress?: () => void }) {
  return (
    <YStack
      flex={1}
      bg="#F3F4EF"
    >
      <AppHeader />
      <BottomBar />
    </YStack>
  )
}
