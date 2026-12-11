import { HomeScreen } from 'app/features/home/screen'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

export default function Screen() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack.Screen
        options={{
          headerShown: false,
          title: 'Tori',
        }}
      />
      <HomeScreen />
    </>
  )
}
