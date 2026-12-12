'use client'

import { MessageCircle } from '@tamagui/lucide-icons'
import { Text, XStack, YStack } from 'tamagui'
import { openWhatsApp } from '../../utils/whatsapp'

const ink = '#1A1C19'
const body = '#5C615C'

export function NobodyHereCard() {
  return (
    <YStack
      bg="#FFFFFF"
      rounded={18}
      borderWidth={1}
      borderColor="#E6E7E2"
      px={16}
      py={16}
      gap={12}
    >
      <Text
        fontFamily="Inter"
        fontSize={20}
        lineHeight={26}
        color={ink}
      >
        Nobody here yet.
      </Text>
      <Text
        fontFamily="Inter"
        fontSize={14}
        lineHeight={21}
        color={body}
      >
        Try another day or city, or be the first: tell Tori on WhatsApp what you want to play, when
        and where, for example 'Badminton tomorrow 7 pm in HSR Layout, Bangalore'.
      </Text>
      <XStack
        self="flex-start"
        items="center"
        gap={8}
        bg={ink}
        px={14}
        py={10}
        rounded={999}
        accessibilityRole="button"
        accessibilityLabel="Post a request"
        onPress={() => {
          openWhatsApp()
        }}
        pressStyle={{ opacity: 0.7 }}
      >
        <MessageCircle
          size={16}
          color="#FFFFFF"
          strokeWidth={2}
        />
        <Text
          fontFamily="Inter"
          fontSize={14}
          lineHeight={18}
          color="#FFFFFF"
        >
          Post a request
        </Text>
      </XStack>
    </YStack>
  )
}
