'use client'

import { GameCard, YStack } from '@my/ui'
import { useEffect, useState } from 'react'
import { getRequests } from '../../api/requests'
import type { GameRequest } from '../../api/types'
import { toGameCard } from '../../utils/format'
import { NobodyHereCard } from './empty-games'
import { FilterStack } from './filters'

export function HomeGames() {
  const [requests, setRequests] = useState<GameRequest[]>([])
  const [loaded, setLoaded] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    getRequests()
      .then((data) => {
        if (!cancelled) setRequests(data.items)
      })
      .catch(() => {
        if (!cancelled) setRequests([])
      })
      .finally(() => {
        if (!cancelled) setLoaded(true)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const activities = [...new Set(requests.map((request) => request.activity))].sort()
  const visible = requests.filter((request) => selected === null || request.activity === selected)

  return (
    <YStack gap={12}>
      <FilterStack
        activities={activities}
        selected={selected}
        onSelect={setSelected}
      />
      <YStack
        px={20}
        gap={12}
      >
        {loaded && visible.length === 0 ? (
          <NobodyHereCard />
        ) : (
          visible.map((request) => {
            const card = toGameCard(request)
            return (
              <GameCard
                key={card.id}
                title={card.title}
                status={card.status}
                summary={card.summary}
                when={card.when}
                where={card.where}
                joined={card.joined}
                spots={card.spots}
                posted={card.posted}
              />
            )
          })
        )}
      </YStack>
    </YStack>
  )
}
