import type { BasicFetchResult } from '@/types/request.ts'

export interface AttachmentItem {
  id: number
  original_name: string
  save_name: string
  file_path: string
  file_size: number
  file_ext: string
  file_type: string
  storage_type: number
  create_time: string
  update_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<AttachmentItem>>>('system/attachment/index', { params })
  },

  getRecyclePageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<AttachmentItem>>>('system/attachment/recycle', { params })
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/attachment/delete', data)
  },

  recoverys(data) {
    return useHttp.Put<ResOptions>('system/attachment/recovery', data)
  },

  realDeletes(data) {
    return useHttp.Delete<ResOptions>('system/attachment/realDelete', data)
  },
}
