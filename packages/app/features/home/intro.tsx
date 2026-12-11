'use client'

import { Text, YStack } from '@my/ui'
import { Platform } from 'react-native'

const title = '#1A1C19'
const body = '#5C615C'

export function HomeIntro() {
  return (
    <YStack px={20} pt={18} gap={14}>
      <Text
        fontFamily={Platform.OS === 'web' ? 'var(--font-manrope, Manrope)' : 'Manrope'}
        fontWeight="400"
        fontSize={34}
        lineHeight={40}
        letterSpacing={-0.8}
        color={title}
      >
        Find someone{'\n'}to play with.
      </Text>
      <Text fontFamily="Inter" fontSize={15} lineHeight={22} color={body}>
        Every game people post to Tori on WhatsApp, as it happens. Spot one you like? Tap Join:
        WhatsApp opens with a code, you send it, and the organiser gets your profile. Numbers are
        only shared once they say yes.
      </Text>
    </YStack>
  )
}
