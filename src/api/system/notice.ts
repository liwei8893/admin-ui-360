import type { BasicFetchResult } from '@/types/request.ts'

export interface NoticeItem {
  id: number
  title: string
  content: string
  type: number
  status: number
  create_time: string
  update_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<NoticeItem>>>('system/notice/index', { params })
  },

  getRecyclePageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<NoticeItem>>>('system/notice/recycle', { params })
  },

  save(params = {}) {
    return useHttp.Post('system/notice/save', params)
  },

  read(params = {}) {
    return useHttp.Post<ResOptions<NoticeItem>>('system/notice/read', params)
  },

  deletes(data) {
    return useHttp.Delete('system/notice/delete', data)
  },

  recoverys(data) {
    return useHttp.Put('system/notice/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete('system/notice/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put(`system/notice/update/${id}`, data)
  },
}
