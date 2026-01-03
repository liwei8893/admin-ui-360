import type { BasicFetchResult } from '@/types/request.ts'

export interface QueueLogItem {
  id: number
  queue_name: string
  job_id: string
  status: number
  attempt_count: number
  next_attempt_time: string
  created_at: string
}

export default {
  getPageList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<QueueLogItem>>>('system/logs/getQueueLogPageList', { params })
  },

  deletes(data) {
    return useHttp.Delete<ResOptions>('system/logs/deleteQueueLog', data)
  },
}
