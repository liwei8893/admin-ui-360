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
    return useHttp.Get<ResOptions<BasicFetchResult<UserItem>>>('system/user/index', { params })
  },

  getRecyclePageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<UserItem>>>('system/user/recycle', { params })
  },

  read(id: number) {
    return useHttp.Get<ResOptions<UserItem>>(`system/user/read/${id}`)
  },

  save(params = {}) {
    return useHttp.Post('system/user/save', params)
  },

  deletes(data: { ids: number[] }) {
    return useHttp.Delete('system/user/delete', data)
  },

  recoverys(data: { ids: number[] }) {
    return useHttp.Put('system/user/recovery', data)
  },

  realDeletes(data: { ids: number[] }) {
    return useHttp.Delete('system/user/realDelete', data)
  },

  update(id: number, data = {}) {
    return useHttp.Put(`system/user/update/${id}`, data)
  },

  changeStatus(data = {}) {
    return useHttp.Put('system/user/changeStatus', data)
  },

  clearCache(params = {}) {
    return useHttp.Post('system/user/clearCache', params)
  },

  setHomePage(data = {}) {
    return useHttp.Post('system/user/setHomePage', data)
  },

  initUserPassword(data: { ids: number[] }) {
    return useHttp.Put('system/user/initUserPassword', data)
  },

  updateInfo(data = {}) {
    return useHttp.Post('system/user/updateInfo', data)
  },

  modifyPassword(data = {}) {
    return useHttp.Post('system/user/modifyPassword', data)
  },
}
