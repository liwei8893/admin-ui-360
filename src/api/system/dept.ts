export interface DeptItem {
  id: number
  parent_id: number
  name: string
  leader: string
  phone: string
  status: number
  sort: number
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<DeptItem[]>>('system/dept/index', { params })
  },

  getLeaderList(params = {}) {
    return useHttp.Get('system/dept/getLeaderList', { params })
  },

  addLeader(data = {}) {
    return useHttp.Post('system/dept/addLeader', data)
  },

  delLeader(data = {}) {
    return useHttp.Delete('system/dept/delLeader', data)
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<DeptItem[]>>('system/dept/recycle', { params })
  },

  tree() {
    return useHttp.Get<ResOptions<DeptItem[]>>('system/dept/tree')
  },

  save(params = {}) {
    return useHttp.Post('system/dept/save', params)
  },

  deletes(data) {
    return useHttp.Delete('system/dept/delete', data)
  },

  recoverys(data) {
    return useHttp.Put('system/dept/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete('system/dept/realDelete', data)
  },

  update(id, params = {}) {
    return useHttp.Put(`system/dept/update/${id}`, params)
  },

  numberOperation(data = {}) {
    return useHttp.Put('system/dept/numberOperation', data)
  },

  changeStatus(data = {}) {
    return useHttp.Put('system/dept/changeStatus', data)
  },
}
