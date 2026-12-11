import type { GameSport } from '@my/ui'

export type DummyGame = {
  id: string
  sport: GameSport
  status: string
  summary: string
  when: string
  where: string
  joined: number
  spots: number
  posted: string
}

export const dummyGames: DummyGame[] = []
