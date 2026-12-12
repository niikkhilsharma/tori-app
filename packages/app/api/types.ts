export type GameRequest = {
  id: string
  first_name: string
  activity: string
  city: string
  area: string
  play_date: string
  time_label: string
  day_part: string
  window_start: string
  skill_level: string | null
  players_needed: number
  notes: string | null
  board_status: string
  created_at: string
  join_code: string
  joined_count: number
  joined_names: string[]
}

export type RequestsResponse = {
  total: number
  items: GameRequest[]
}
