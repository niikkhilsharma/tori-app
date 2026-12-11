'use client'

import { Home, MessageCircle, Search, Wallet } from '@tamagui/lucide-icons'
import { Text, YStack } from 'tamagui'

const icons = {
  Home,
  Search,
  MessageCircle,
  Wallet,
}

export type TabIconName = keyof typeof icons

type TabItemProps = {
  icon: TabIconName
  size?: number
  label: string
  active?: boolean
  onPress?: () => void
}

const activeColor = '#E23B6A'
const idleColor = '#8E938C'
const activeWash = '#FDE8EE'

export function TabItem({ icon, size = 20, label, active = false, onPress }: TabItemProps) {
  const Icon = icons[icon]
  const color = active ? activeColor : idleColor

  return (
    <YStack
      items="center"
      justify="center"
      gap={4}
      flex={1}
      px={active ? 14 : 6}
      py={active ? 8 : 4}
      rounded={999}
      bg={active ? activeWash : 'transparent'}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      pressStyle={{ opacity: 0.7 }}
      style={
        active
          ? {
              shadowColor: '#E23B6A',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.16,
              shadowRadius: 10,
              elevation: 3,
            }
          : undefined
      }
    >
      <Icon
        size={size}
        color={color}
        fill={active ? color : 'none'}
        strokeWidth={2}
      />
      <Text
        fontFamily="Inter"
        fontSize={11}
        lineHeight={14}
        color={color}
      >
        {label}
      </Text>
    </YStack>
  )
}
