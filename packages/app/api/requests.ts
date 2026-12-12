import { apiGet } from './client'
import type { RequestsResponse } from './types'

export function getRequests() {
  return apiGet<RequestsResponse>('/api/requests')
}
