'use client'

import { FilterBadge, XStack, YStack } from '@my/ui'
import { titleCase } from '../../utils/format'

type FilterStackProps = {
  activities: string[]
  selected: string | null
  onSelect: (activity: string | null) => void
}

export function FilterStack({ activities, selected, onSelect }: FilterStackProps) {
  const sports: { id: string; heading: string }[] = [
    { id: 'all-sports', heading: 'All sports' },
    ...activities.map((activity) => ({
      id: activity,
      heading: titleCase(activity),
    })),
  ]

  return (
    <YStack px={20} pt={12}>
      <XStack
        gap={8}
        flexWrap="wrap"
      >
        {sports.map((item) => (
          <FilterBadge
            key={item.id}
            heading={item.heading}
            active={item.id === 'all-sports' ? selected === null : selected === item.id}
            onPress={() => onSelect(item.id === 'all-sports' ? null : item.id)}
          />
        ))}
      </XStack>
    </YStack>
  )
}
