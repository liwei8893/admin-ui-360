import type { BasicFetchResult } from '@/types/request.ts'

export interface PostItem {
  id: number
  code: string
  name: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<PostItem>>>('system/post/index', { params })
  },

  getList(params = {}) {
    return useHttp.Get<ResOptions<PostItem[]>>('system/post/list', { params })
  },

  getRecyclePageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<PostItem>>>('system/post/recycle', { params })
  },

  save(params = {}) {
    return useHttp.Post('system/post/save', params)
  },

  deletes(data) {
    return useHttp.Delete('system/post/delete', data)
  },

  recoverys(data) {
    return useHttp.Put('system/post/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete('system/post/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put(`system/post/update/${id}`, data)
  },

  numberOperation(data = {}) {
    return useHttp.Put('system/post/numberOperation', data)
  },

  changeStatus(data = {}) {
    return useHttp.Put('system/post/changeStatus', data)
  },
}
