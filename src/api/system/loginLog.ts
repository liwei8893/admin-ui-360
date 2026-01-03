import type { BasicFetchResult } from '@/types/request.ts'

export interface LoginLogItem {
  id: number
  user_id: number
  username: string
  ip: string
  location: string
  browser: string
  os: string
  status: number
  message: string
  create_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<LoginLogItem>>>('system/logs/getLoginLogPageList', { params })
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/logs/deleteLoginLog', data)
  },
}
