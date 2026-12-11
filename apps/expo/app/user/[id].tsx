import { UserDetailScreen } from 'app/features/user/detail-screen'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'

export default function Screen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  return (
    <>
      <Stack.Screen
        options={{
          title: 'User',
          presentation: 'modal',
          animation: 'slide_from_right',
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      />
      <UserDetailScreen id={id as string} onBack={() => router.back()} />
    </>
  )
}
