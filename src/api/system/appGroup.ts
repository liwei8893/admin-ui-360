import type { BasicFetchResult } from '@/types/request.ts'

export interface AppGroupItem {
  id: number
  name: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<AppGroupItem>>>('system/appGroup/index', { params })
  },

  getSelectList(params = {}) {
    return useHttp.Get<ResOptions<AppGroupItem[]>>('system/appGroup/list', { params })
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<AppGroupItem[]>>('system/appGroup/recycle', { params })
  },

  save(data = {}) {
    return useHttp.Post<ResOptions>('system/appGroup/save', data)
  },

  read(data = {}) {
    return useHttp.Post<ResOptions<AppGroupItem>>('system/appGroup/read', data)
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/appGroup/delete', data)
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('system/appGroup/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('system/appGroup/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`system/appGroup/update/${id}`, data)
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/appGroup/changeStatus', data)
  },
}
