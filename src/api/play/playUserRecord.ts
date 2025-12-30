import type { BasicFetchResult } from '@/types/request'

export interface PlayUserRecordItem {
  id: number
  user_id: number
  game_type: number
  score: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<PlayUserRecordItem>>>('play/userRecord/index', { params })
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<PlayUserRecordItem>>('play/userRecord/read', data)
}
