import type { BasicFetchResult } from '@/types/request.ts'

export interface DataMaintainItem {
  id: number
  table_name: string
  table_comment: string
  table_rows: number
  data_length: number
  index_length: number
  create_time: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<DataMaintainItem>>>('system/dataMaintain/index', { params })
  },

  getDetailed(params = {}) {
    return useHttp.Get<ResOptions<DataMaintainItem>>('system/dataMaintain/detailed', { params })
  },

  optimize(data = {}) {
    return useHttp.Post<ResOptions>('system/dataMaintain/optimize', data)
  },

  fragment(data = {}) {
    return useHttp.Post<ResOptions>('system/dataMaintain/fragment', data)
  },
}
