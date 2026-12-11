'use client'

import { StatCard, XStack, YStack } from '@my/ui'

const cards = [
  {
    icon: 'Search' as const,
    heading: 'Looking right now',
    value: 0,
    footer: '0 more confirming a partner',
  },
  {
    icon: 'Calendar' as const,
    heading: 'Games today',
    value: 0,
    footer: 'requested for today',
  },
  {
    icon: 'Heart' as const,
    heading: 'Filled this week',
    value: 0,
    footer: 'games with every spot taken',
  },
  {
    icon: 'Trophy' as const,
    heading: 'Sports',
    value: 0,
    footer: 'with someone looking',
  },
]

export function HomeStats() {
  return (
    <YStack
      px={20}
      pt={22}
      gap={12}
    >
      <XStack gap={12}>
        <StatCard {...cards[0]} />
        <StatCard {...cards[1]} />
      </XStack>
      <XStack gap={12}>
        <StatCard {...cards[2]} />
        <StatCard {...cards[3]} />
      </XStack>
    </YStack>
  )
}
