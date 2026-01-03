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
    return useHttp.Post<ResOptions>('system/notice/save', params)
  },

  read(params = {}) {
    return useHttp.Post<ResOptions>('system/notice/read', params)
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/notice/delete', data)
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('system/notice/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('system/notice/realDelete', data)
  },

  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`system/notice/update/${id}`, data)
  },
}
