import { useHttp } from '@/composables/useHttp'
import type { BasicFetchResult } from '@/types/request.ts'

export interface AvatarItem {
  id: number
  user_id: number
  avatar: string
  points: number
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<AvatarItem>>>('score/avatar/index', { params })
  },
}
