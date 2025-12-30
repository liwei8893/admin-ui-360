import type { BasicFetchResult } from '@/types/request'

export interface ExamItem {
  id: number
  title: string
  time: number
  status: number
  score: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<ExamItem>>>('question/exam/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('question/exam/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`question/exam/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<ExamItem>>('question/exam/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/exam/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<ExamItem[]>>('question/exam/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('question/exam/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/exam/realDelete', data)
}

export function changeSort(data: { id: number, sort: number }) {
  return useHttp.Put<ResOptions>('question/exam/changeSort', data)
}
