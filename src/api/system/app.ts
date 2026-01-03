import type { BasicFetchResult } from '@/types/request.ts'

export interface AppItem {
  id: number
  app_name: string
  app_id: string
  app_secret: string
  group_id: number
  description: string
  status: number
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<AppItem>>>('system/app/index', { params })
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<AppItem[]>>('system/app/recycle', { params })
  },

  save(data = {}) {
    return useHttp.Post<ResOptions>('system/app/save', data)
  },

  read(params = {}) {
    return useHttp.Post<ResOptions<AppItem>>('system/app/read', params)
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/app/delete', data)
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('system/app/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('system/app/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`system/app/update/${id}`, data)
  },

  getAppId() {
    return useHttp.Get<ResOptions>('system/app/getAppId')
  },

  getAppSecret() {
    return useHttp.Get<ResOptions>('system/app/getAppSecret')
  },

  bind(id, data = {}) {
    return useHttp.Put<ResOptions>(`system/app/bind/${id}`, data)
  },

  getBindApiList(params = {}) {
    return useHttp.Get<ResOptions>('system/app/getApiList', { params })
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/app/changeStatus', data)
  },
}
