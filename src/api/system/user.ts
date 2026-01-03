import type { BasicFetchResult } from '@/types/request'

interface UserItem {
  id: number
  username: string
  nickname: string
  phone: string
  avatar: string
  email: string
  dept_id: number
  status: number
  create_time: string
  update_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<SystemUser>>>('system/user/index', { params })
  },

  getRecyclePageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<SystemUser>>>('system/user/recycle', { params })
  },

  read(id: number) {
    return useHttp.Get<ResOptions<SystemUser>>(`system/user/read/${id}`)
  },

  save(params = {}) {
    return useHttp.Post<ResOptions>('system/user/save', params)
  },

  deletes(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/user/delete', data)
  },

  recoverys(data: { ids: number[] }) {
    return useHttp.Put<ResOptions>('system/user/recovery', data)
  },

  realDeletes(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/user/realDelete', data)
  },

  update(id: number, data = {}) {
    return useHttp.Put<ResOptions>('system/user/update/${id}', data)
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/user/changeStatus', data)
  },

  clearCache(params = {}) {
    return useHttp.Post<ResOptions>('system/user/clearCache', params)
  },

  setHomePage(data = {}) {
    return useHttp.Post<ResOptions>('system/user/setHomePage', data)
  },

  initUserPassword(data: { id: number[] }) {
    return useHttp.Put<ResOptions>('system/user/initUserPassword', data)
  },

  updateInfo(data = {}) {
    return useHttp.Post<ResOptions>('system/user/updateInfo', data)
  },

  modifyPassword(data = {}) {
    return useHttp.Post<ResOptions>('system/user/modifyPassword', data)
  },
}
export interface Pivot {
  user_id: number
  role_id: number
}

export interface RoleList {
  id: number
  name: string
  pivot: Pivot
}

export interface Pivot {
  user_id: number
  dept_id: number
}

export interface DeptList {
  id: number
  name: string
  pivot: Pivot
}

export interface SystemUser {
  id: number
  username: string
  password: string
  user_type: string
  nickname: string
  phone: string
  call_number: string
  user_group: number
  email?: any
  avatar: string
  signed?: any
  dashboard: string
  status: number
  login_ip: string
  login_time: string
  backend_setting: string
  remark?: any
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  roleList: RoleList[]
  postList: any[]
  deptList: DeptList[]
}
