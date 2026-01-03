interface MenuItem {
  id: number
  parent_id: number
  name: string
  path: string
  component: string
  redirect: string
  type: number
  title: string
  icon: string
  permission: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<MenuItem[]>>('system/menu/index', { params })
  },

  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<MenuItem[]>>('system/menu/recycle', { params })
  },

  tree(params = {}) {
    return useHttp.Get<ResOptions<MenuItem[]>>('system/menu/tree', { params })
  },

  save(params = {}) {
    return useHttp.Post<ResOptions>('system/menu/save', params)
  },

  deletes(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/menu/delete', data)
  },

  recoverys(data: { ids: number[] }) {
    return useHttp.Put<ResOptions>('system/menu/recovery', data)
  },

  realDeletes(data: { ids: number[] }) {
    return useHttp.Delete<ResOptions>('system/menu/realDelete', data)
  },

  update(id: number, data = {}) {
    return useHttp.Put<ResOptions>(`system/menu/update/${id}`, data)
  },

  numberOperation(data = {}) {
    return useHttp.Put<ResOptions>('system/menu/numberOperation', data)
  },

  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('system/menu/changeStatus', data)
  },
}
