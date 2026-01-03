import type { BasicFetchResult } from '@/types/request.ts'

export interface ApiItem {
  id: number
  group_id: number
  title: string
  path: string
  method: string
  description: string
  status: number
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<ApiItem>>>('system/api/index', { params })
  },

  getModuleList() {
    return useHttp.Get<ResOptions>('system/api/getModuleList')
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<ApiItem[]>>('system/api/recycle', { params })
  },

  save(data = {}) {
    return useHttp.Post<ResOptions>('system/api/save', data)
  },

  read(data = {}) {
    return useHttp.Post<ResOptions<ApiItem>>('system/api/read', data)
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/api/delete', data)
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('system/api/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('system/api/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`system/api/update/${id}`, data)
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/api/changeStatus', data)
  },
}
