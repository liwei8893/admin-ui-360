import type { BasicFetchResult } from '@/types/request.ts'

export interface OperLogItem {
  id: number
  user_id: number
  username: string
  method: string
  path: string
  ip: string
  location: string
  status: number
  spend_time: number
  user_agent: string
  create_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<OperLogItem>>>('system/logs/getOperLogPageList', { params })
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/logs/deleteOperLog', data)
  },
}
