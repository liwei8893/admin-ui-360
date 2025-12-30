import type { BasicFetchResult } from '@/types/request'

export interface ExamHistoryItem {
  id: number
  user_id: number
  exam_id: number
  score: number
  status: number
  start_time: string
  end_time: string
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<ExamHistoryItem>>>('question/examHistory/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('question/examHistory/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`question/examHistory/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<ExamHistoryItem>>('question/examHistory/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/examHistory/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<ExamHistoryItem[]>>('question/examHistory/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('question/examHistory/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/examHistory/realDelete', data)
}
