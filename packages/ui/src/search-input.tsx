'use client'

import { Search } from '@tamagui/lucide-icons'
import { Input, XStack } from 'tamagui'

type SearchInputProps = {
  placeholder?: string
  value?: string
  onChangeText?: (value: string) => void
}

export function SearchInput({
  placeholder = 'Search',
  value,
  onChangeText,
}: SearchInputProps) {
  return (
    <XStack
      items="center"
      gap={10}
      bg="#FFFFFF"
      rounded={999}
      px={14}
      height={48}
      borderWidth={1}
      borderColor="#E6E7E2"
    >
      <Search
        size={18}
        color="#8E938C"
        strokeWidth={2}
      />
      <Input
        unstyled
        flex={1}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8E938C"
        fontFamily="Inter"
        fontSize={15}
        color="#1A1C19"
        height={48}
        borderWidth={0}
        bg="transparent"
        p={0}
      />
    </XStack>
  )
}
