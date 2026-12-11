'use client'

import { useEffect, useState } from 'react'
import { Text, XStack, YStack } from 'tamagui'

type LivePillProps = {
  label?: string
}

export function LivePill({ label = 'Live' }: LivePillProps) {
  const [bright, setBright] = useState(true)

  useEffect(() => {
    const id = setInterval(() => setBright((value) => !value), 800)
    return () => clearInterval(id)
  }, [])

  return (
    <XStack
      items="center"
      gap={7}
      bg="#FFFFFF"
      height={32}
      px={12}
      rounded={999}
      borderWidth={1}
      borderColor="#E6E7E2"
      accessibilityLabel={label}
      style={{
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
      }}
    >
      <YStack
        width={8}
        height={8}
        rounded={4}
        bg="#3DDC4E"
        opacity={bright ? 1 : 0.25}
      />
      <Text
        fontFamily="Inter"
        fontSize={13}
        lineHeight={16}
        color="#6A6E66"
      >
        {label}
      </Text>
    </XStack>
  )
}
