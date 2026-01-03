import type { BasicFetchResult } from '@/types/request.ts'

export interface ApiLogItem {
  id: number
  api_id: number
  path: string
  method: string
  ip: string
  location: string
  status: number
  spend_time: number
  create_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<ApiLogItem>>>('system/logs/getApiLogPageList', { params })
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/logs/deleteApiLog', data)
  },
}
