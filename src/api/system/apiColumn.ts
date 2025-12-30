import type { BasicFetchResult } from '@/types/request.ts'

export interface ApiColumnItem {
  id: number
  api_id: number
  name: string
  field_name: string
  field_type: string
  is_required: number
  default_value: string
  description: string
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<ApiColumnItem>>>('system/apiColumn/index', { params })
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<ApiColumnItem[]>>('system/apiColumn/recycle', { params })
  },

  save(data = {}) {
    return useHttp.Post('system/apiColumn/save', data)
  },

  read(data = {}) {
    return useHttp.Post<ResOptions<ApiColumnItem>>('system/apiColumn/read', data)
  },

  deletes(data) {
    return useHttp.Delete('system/apiColumn/delete', data)
  },

  recoverys(data) {
    return useHttp.Put('system/apiColumn/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete('system/apiColumn/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put(`system/apiColumn/update/${id}`, data)
  },

  changeStatus(data = {}) {
    return useHttp.Put('system/apiColumn/changeStatus', data)
  },
}
