'use client'

import { Feather, Volleyball } from '@tamagui/lucide-icons'
import { Text, XStack } from 'tamagui'

const icons = {
  Feather,
  Volleyball,
}

export type FilterIconName = keyof typeof icons

type FilterBadgeProps = {
  heading: string
  icon?: FilterIconName
  iconColor?: string
  active?: boolean
  disabled?: boolean
  onPress?: () => void
}

const ink = '#1A1C19'
const idleBorder = '#E6E7E2'
const disabledInk = '#8E938C'
const iconSlot = 16

export function FilterBadge({
  heading,
  icon,
  iconColor = ink,
  active = false,
  disabled = false,
  onPress,
}: FilterBadgeProps) {
  const Icon = icon ? icons[icon] : null
  const color = disabled ? disabledInk : active ? '#FFFFFF' : ink

  return (
    <XStack
      items="center"
      gap={6}
      px={12}
      py={8}
      rounded={999}
      bg={active && !disabled ? ink : '#FFFFFF'}
      borderWidth={1}
      borderColor={active && !disabled ? ink : idleBorder}
      pointerEvents={disabled ? 'none' : 'auto'}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={heading}
      accessibilityState={{ selected: active, disabled }}
      pressStyle={disabled ? undefined : { opacity: 0.7 }}
    >
      {Icon ? (
        <Icon size={iconSlot} color={disabled || active ? color : iconColor} strokeWidth={2} />
      ) : null}
      <Text fontFamily="Inter" fontSize={14} lineHeight={18} color={color}>
        {heading}
      </Text>
    </XStack>
  )
}
