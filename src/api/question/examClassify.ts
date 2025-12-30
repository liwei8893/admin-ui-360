import type { BasicFetchResult } from '@/types/request'

export interface ExamClassifyItem {
  id: number
  title: string
  pid: number
  status: number
  sort: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<ExamClassifyItem>>>('question/examClassify/index', { params })
}

export function tree() {
  return useHttp.Get<ResOptions<ExamClassifyItem[]>>('question/examClassify/tree')
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('question/examClassify/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`question/examClassify/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<ExamClassifyItem>>('question/examClassify/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/examClassify/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<ExamClassifyItem[]>>('question/examClassify/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('question/examClassify/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/examClassify/realDelete', data)
}

export function importExcel(data = {}) {
  return useHttp.Post<ResOptions>('question/examClassify/import', data)
}

export function changeStatus(data = {}) {
  return useHttp.Put<ResOptions>('question/examClassify/changeStatus', data)
}

export function numberOperation(data = {}) {
  return useHttp.Put<ResOptions>('question/examClassify/numberOperation', data)
}
