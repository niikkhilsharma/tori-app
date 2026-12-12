'use client'

import { TabItem, XStack, type TabIconName } from '@my/ui'
import { useState } from 'react'
import { useSafeArea } from '../../provider/safe-area/use-safe-area'
import { openWhatsApp } from '../../utils/whatsapp'

const tabs: { icon: TabIconName; label: string }[] = [
  { icon: 'Home', label: 'Home' },
  { icon: 'Wallet', label: 'Wallet' },
  { icon: 'MessageCircle', label: 'Requests' },
  { icon: 'Search', label: 'Find' },
]

export function BottomBar() {
  const insets = useSafeArea()
  const [active, setActive] = useState<TabIconName>('Home')

  return (
    <XStack
      position="absolute"
      l={16}
      r={16}
      b={insets.bottom + 10}
      bg="#FFFFFF"
      rounded={999}
      px={8}
      py={6}
      items="center"
      borderWidth={1}
      borderColor="#E8E9E4"
      style={{
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 24,
        elevation: 8,
      }}
    >
      {tabs.map((tab) => (
        <TabItem
          key={tab.label}
          icon={tab.icon}
          label={tab.label}
          active={tab.icon === active}
          onPress={() => {
            if (tab.label === 'Requests') {
              openWhatsApp()
              return
            }
            setActive(tab.icon)
          }}
        />
      ))}
    </XStack>
  )
}
