import type { GameRequest } from '../api/types'

export function titleCase(value: string) {
  return value
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function formatWhen(playDate: string, timeLabel: string) {
  const [year, month, day] = playDate.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(date)
  target.setHours(0, 0, 0, 0)
  const diffDays = Math.round((target.getTime() - today.getTime()) / 86400000)
  const dayLabel =
    diffDays === 0
      ? 'Today'
      : diffDays === 1
        ? 'Tomorrow'
        : date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

  return timeLabel ? `${dayLabel} · ${timeLabel}` : dayLabel
}

export function formatPosted(createdAt: string) {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(createdAt).getTime()) / 60000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min. ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hr. ago`
  const days = Math.round(hours / 24)
  return days === 1 ? '1 day ago' : `${days} days ago`
}

export function formatPlace(area: string, city: string) {
  const cityName = titleCase(city)
  return area ? `${area}, ${cityName}` : cityName
}

export function toGameCard(request: GameRequest) {
  return {
    id: request.id,
    activity: request.activity,
    title: titleCase(request.activity),
    status: titleCase(request.board_status || 'looking'),
    summary: `${request.first_name} is looking for a partner`,
    when: formatWhen(request.play_date, request.time_label),
    where: formatPlace(request.area, request.city),
    joined: request.joined_count,
    spots: request.joined_count + request.players_needed,
    posted: formatPosted(request.created_at),
  }
}
