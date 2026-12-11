'use client'

import { UserDetailScreen } from 'app/features/user/detail-screen'
import { useRouter } from 'next/navigation'
import { useParams } from 'solito/navigation'

export default function Page() {
  const { id } = useParams()
  const router = useRouter()
  return <UserDetailScreen id={id as string} onBack={() => router.back()} />
}
