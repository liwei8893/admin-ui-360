import type { BasicFetchResult } from '@/types/request.ts'

export interface ApiGroupItem {
  id: number
  name: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<ApiGroupItem>>>('system/apiGroup/index', { params })
  },

  getSelectList(params = {}) {
    return useHttp.Get<ResOptions<ApiGroupItem[]>>('system/apiGroup/list', { params })
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<ApiGroupItem[]>>('system/apiGroup/recycle', { params })
  },

  save(data = {}) {
    return useHttp.Post<ResOptions>('system/apiGroup/save', data)
  },

  read(data = {}) {
    return useHttp.Post<ResOptions<ApiGroupItem>>('system/apiGroup/read', data)
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/apiGroup/delete', data)
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('system/apiGroup/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('system/apiGroup/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`system/apiGroup/update/${id}`, data)
  },
}
