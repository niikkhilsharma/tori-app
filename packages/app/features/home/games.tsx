'use client'

import { GameCard, YStack } from '@my/ui'
import { useState } from 'react'
import { dummyGames } from './dummy-games'
import { NobodyHereCard } from './empty-games'
import { FilterStack, type SportId } from './filters'

export function HomeGames() {
  const [sport, setSport] = useState<SportId>('all-sports')
  const visible = dummyGames.filter((game) => sport === 'all-sports' || game.sport === sport)

  return (
    <YStack gap={12}>
      <FilterStack
        sport={sport}
        onSportChange={setSport}
        disabled={dummyGames.length === 0}
      />
      <YStack
        px={20}
        gap={12}
      >
        {visible.length === 0 ? (
          <NobodyHereCard />
        ) : (
          visible.map((game) => (
            <GameCard
              key={game.id}
              sport={game.sport}
              status={game.status}
              summary={game.summary}
              when={game.when}
              where={game.where}
              joined={game.joined}
              spots={game.spots}
              posted={game.posted}
            />
          ))
        )}
      </YStack>
    </YStack>
  )
}
