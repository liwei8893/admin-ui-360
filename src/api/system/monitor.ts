import type { BasicFetchResult } from '@/types/request'

interface OnlineUserItem {
  id: number
  token: string
  user_id: number
  username: string
  ip: string
  address: string
  browser: string
  os: string
  login_time: string
}

export default {
  getServerInfo() {
    return useHttp.Get<ResOptions>('system/server/monitor')
  },

  getOnlineUserPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<OnlineUserItem>>>('system/onlineUser/index', { params })
  },

  kickUser(data = {}) {
    return useHttp.Post<ResOptions>('system/onlineUser/kick', data)
  },

  getCacheInfo() {
    return useHttp.Get<ResOptions>('system/cache/monitor')
  },

  view(data) {
    return useHttp.Post<ResOptions>('system/cache/view', data)
  },

  deleteKey(data) {
    return useHttp.Delete<ResOptions>('system/cache/delete', data)
  },

  clear() {
    return useHttp.Delete<ResOptions>('system/cache/clear')
  },
}
