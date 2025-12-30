import type { BasicFetchResult } from '@/types/request.ts'
import { useHttp } from '@/composables/useHttp'

export interface HistoryItem {
  id: number
  user_id: number
  question_id: number
  is_correct: number
  answer: string
  create_time: string
  update_time: string
}

export default {
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<HistoryItem>>>('question/history/index', { params })
  },

  read(data = {}) {
    return useHttp.Get<ResOptions<HistoryItem>>('question/history/read', { params: data })
  },
}
