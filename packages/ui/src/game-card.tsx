'use client'

import { Calendar, Clock, Feather, MapPin, UserPlus, Users, Volleyball } from '@tamagui/lucide-icons'
import { Text, XStack, YStack } from 'tamagui'

const sports = {
  badminton: { title: 'Badminton', Icon: Feather, color: '#C4A15A' },
  football: { title: 'Football', Icon: Volleyball, color: '#1A1C19' },
}

export type GameSport = keyof typeof sports

type GameCardProps = {
  sport: GameSport
  status: string
  summary: string
  when: string
  where: string
  joined: number
  spots: number
  posted: string
  onJoin?: () => void
}

const ink = '#1A1C19'
const body = '#3F433E'
const muted = '#8E938C'
const line = '#E6E7E2'
const mint = '#E4F2E6'
const mintInk = '#3E6B45'

function MetaRow({
  icon: Icon,
  label,
}: {
  icon: typeof Calendar
  label: string
}) {
  return (
    <XStack
      items="center"
      gap={10}
    >
      <Icon
        size={16}
        color={muted}
        strokeWidth={2}
      />
      <Text
        flex={1}
        fontFamily="Inter"
        fontSize={14}
        lineHeight={20}
        color={body}
      >
        {label}
      </Text>
    </XStack>
  )
}

export function GameCard({
  sport,
  status,
  summary,
  when,
  where,
  joined,
  spots,
  posted,
  onJoin,
}: GameCardProps) {
  const { title, Icon, color } = sports[sport]
  const left = Math.max(spots - joined, 0)
  const spotLabel = left === 1 ? '1 spot left' : `${left} spots left`

  return (
    <YStack
      bg="#FFFFFF"
      rounded={18}
      borderWidth={1}
      borderColor={line}
      px={14}
      py={14}
      gap={14}
    >
      <XStack
        items="center"
        gap={12}
      >
        <YStack
          width={44}
          height={44}
          rounded={999}
          bg={mint}
          items="center"
          justify="center"
        >
          <Icon
            size={22}
            color={color}
            strokeWidth={2}
          />
        </YStack>
        <YStack
          flex={1}
          gap={2}
        >
          <Text
            fontFamily="Inter"
            fontSize={18}
            lineHeight={22}
            color={ink}
          >
            {title}
          </Text>
          <Text
            fontFamily="Inter"
            fontSize={13}
            lineHeight={18}
            color={muted}
          >
            {summary}
          </Text>
        </YStack>
        <XStack
          shrink={0}
          bg={mint}
          px={10}
          py={5}
          rounded={999}
        >
          <Text
            fontFamily="Inter"
            fontSize={13}
            lineHeight={16}
            color={mintInk}
          >
            {status}
          </Text>
        </XStack>
      </XStack>
      <YStack gap={10}>
        <MetaRow
          icon={Calendar}
          label={when}
        />
        <MetaRow
          icon={MapPin}
          label={where}
        />
        <MetaRow
          icon={Users}
          label={`${joined}/${spots} joined · ${spotLabel}`}
        />
      </YStack>
      <YStack
        height={1}
        bg={line}
      />
      <XStack
        items="center"
        justify="space-between"
        gap={12}
      >
        <XStack
          flex={1}
          items="center"
          gap={8}
        >
          <Clock
            size={16}
            color={muted}
            strokeWidth={2}
          />
          <Text
            flex={1}
            fontFamily="Inter"
            fontSize={13}
            lineHeight={18}
            color={muted}
          >
            {posted}
          </Text>
        </XStack>
        <XStack
          items="center"
          gap={6}
          bg={ink}
          px={14}
          py={10}
          rounded={14}
          onPress={onJoin}
          accessibilityRole="button"
          accessibilityLabel={`Join ${title}`}
          pressStyle={{ opacity: 0.7 }}
        >
          <UserPlus
            size={16}
            color="#FFFFFF"
            strokeWidth={2}
          />
          <Text
            fontFamily="Inter"
            fontSize={14}
            lineHeight={18}
            color="#FFFFFF"
          >
            Join
          </Text>
        </XStack>
      </XStack>
    </YStack>
  )
}
