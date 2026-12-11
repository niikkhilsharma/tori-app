'use client'

import { FilterBadge, XStack, YStack, type FilterIconName } from '@my/ui'

export type SportId = 'all-sports' | 'badminton' | 'football'

const sports: {
  id: SportId
  heading: string
  icon?: FilterIconName
  iconColor?: string
}[] = [
  { id: 'all-sports', heading: 'All sports' },
  { id: 'badminton', heading: 'Badminton', icon: 'Feather', iconColor: '#C4A15A' },
  { id: 'football', heading: 'Football', icon: 'Volleyball' },
]

type FilterStackProps = {
  sport: SportId
  onSportChange: (sport: SportId) => void
  disabled?: boolean
}

export function FilterStack({ sport, onSportChange, disabled = false }: FilterStackProps) {
  const visible = disabled ? sports.filter((item) => item.id === 'all-sports') : sports

  return (
    <YStack px={20} pt={12}>
      <XStack
        gap={8}
        flexWrap="wrap"
      >
        {visible.map((item) => (
          <FilterBadge
            key={item.id}
            heading={item.heading}
            icon={item.icon}
            iconColor={item.iconColor}
            active={sport === item.id}
            onPress={() => onSportChange(sport === item.id ? 'all-sports' : item.id)}
          />
        ))}
      </XStack>
    </YStack>
  )
}
