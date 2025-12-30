import type { BasicFetchResult } from '@/types/request'

export interface QuestionItem {
  id: number
  knows_id: number
  type: number
  title: string
  options: string
  answer: string
  analysis: string
  score: number
  difficulty: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<QuestionItem>>>('question/list/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('question/list/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`question/list/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<QuestionItem>>('question/list/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/list/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<QuestionItem[]>>('question/list/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('question/list/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/list/realDelete', data)
}

export function changeStatus(data = {}) {
  return useHttp.Put<ResOptions>('question/list/changeStatus', data)
}

export function getCourseQuestion(params: { course_id: number }) {
  return useHttp.Get<ResOptions>('question/list/getCourseQuestion', { params })
}
