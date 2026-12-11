'use client'

import { SearchInput, YStack } from '@my/ui'
import { useEffect, useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  LayoutAnimation,
  Platform,
  ScrollView,
  type KeyboardEvent,
} from 'react-native'
import { BottomBar } from './bottom-bar'
import { AppHeader } from './header'
import { HomeIntro } from './intro'
import { HomeGames } from './games'
import { HomeStats } from './stats'

const searchGap = 16
const closedPadding = 120
const openPadding = 20

function keyboardPadding(event: KeyboardEvent, open: boolean) {
  const duration = event.duration > 10 ? event.duration : 250
  LayoutAnimation.configureNext({
    duration,
    update: { duration, type: LayoutAnimation.Types.keyboard },
  })
  return open ? openPadding : closedPadding
}

export function HomeScreen(_props: { onLinkPress?: () => void }) {
  const [query, setQuery] = useState('')
  const [headerHeight, setHeaderHeight] = useState(0)
  const [paddingBottom, setPaddingBottom] = useState(closedPadding)

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'
    const showSub = Keyboard.addListener(showEvent, (event) => {
      setPaddingBottom(keyboardPadding(event, true))
    })
    const hideSub = Keyboard.addListener(hideEvent, (event) => {
      setPaddingBottom(keyboardPadding(event, false))
    })

    return () => {
      showSub.remove()
      hideSub.remove()
    }
  }, [])

  return (
    <YStack flex={1} bg="#F3F4EF">
      <YStack
        onLayout={(event) => {
          setHeaderHeight(event.nativeEvent.layout.height)
        }}
      >
        <AppHeader />
      </YStack>
      <YStack flex={1} overflow="hidden">
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? undefined : 'height'}
          keyboardVerticalOffset={headerHeight}
        >
          <ScrollView
            style={{ flex: 1 }}
            automaticallyAdjustKeyboardInsets
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom }}
          >
            <HomeIntro />
            <HomeStats />
            <YStack px={20} pt={searchGap}>
              <SearchInput
                placeholder="Search an area, city, sport or name"
                value={query}
                onChangeText={setQuery}
              />
            </YStack>
            <HomeGames />
          </ScrollView>
        </KeyboardAvoidingView>
      </YStack>
      <BottomBar />
    </YStack>
  )
}
