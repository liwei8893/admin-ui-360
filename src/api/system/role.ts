import type { BasicFetchResult } from '@/types/request.ts'

export interface RoleItem {
  id: number
  name: string
  code: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<RoleItem>>>('system/role/index', { params })
  },

  getList(params = {}) {
    return useHttp.Get<ResOptions<RoleItem[]>>('system/role/list', { params })
  },

  getMenuByRole(id) {
    return useHttp.Get<ResOptions>(`system/role/getMenuByRole/${id}`)
  },

  getDeptByRole(id) {
    return useHttp.Get<ResOptions>(`system/role/getDeptByRole/${id}`)
  },

  getRecyclePageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<RoleItem>>>(`system/role/recycle`, { params })
  },

  save(data = {}) {
    return useHttp.Post<ResOptions>('system/role/save', data)
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/role/delete', data)
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('system/role/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('system/role/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`system/role/update/${id}`, data)
  },

  updateMenuPermission(id, data) {
    return useHttp.Put<ResOptions>(`system/role/menuPermission/${id}`, data)
  },

  numberOperation(data = {}) {
    return useHttp.Put<ResOptions>('system/role/numberOperation', data)
  },

  updateDataPermission(id, data) {
    return useHttp.Put<ResOptions>(`system/role/dataPermission/${id}`, data)
  },

  changeStatus(params = {}) {
    return useHttp.Put<ResOptions>('system/role/changeStatus', params)
  },
}
