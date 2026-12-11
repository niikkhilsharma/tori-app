'use client'

import { Calendar, Heart, Search, Trophy } from '@tamagui/lucide-icons'
import { Text, XStack, YStack } from 'tamagui'

const icons = {
  Search,
  Calendar,
  Heart,
  Trophy,
}

export type StatIconName = keyof typeof icons

type StatCardProps = {
  icon: StatIconName
  heading: string
  value: number
  footer: string
}

const ink = '#1A1C19'
const muted = '#6A6E66'
const faint = '#8E938C'

export function StatCard({ icon, heading, value, footer }: StatCardProps) {
  const Icon = icons[icon]

  return (
    <YStack
      flex={1}
      bg="#FFFFFF"
      rounded={18}
      px={14}
      py={14}
      gap={10}
      borderWidth={1}
      borderColor="#E8E9E4"
    >
      <XStack
        items="center"
        gap={8}
      >
        <Icon
          size={16}
          color={faint}
          strokeWidth={2}
        />
        <Text
          flex={1}
          fontFamily="Inter"
          fontSize={13}
          lineHeight={17}
          color={muted}
        >
          {heading}
        </Text>
      </XStack>
      <YStack gap={2}>
        <Text
          fontFamily="Inter"
          fontSize={32}
          lineHeight={36}
          color={ink}
        >
          {value}
        </Text>
        <Text
          fontFamily="Inter"
          fontSize={12}
          lineHeight={16}
          color={faint}
        >
          {footer}
        </Text>
      </YStack>
    </YStack>
  )
}
