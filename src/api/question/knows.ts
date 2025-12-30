import type { BasicFetchResult } from '@/types/request'

export interface KnowsItem {
  id: number
  title: string
  pid: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<KnowsItem>>>('question/knows/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('question/knows/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`question/knows/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<KnowsItem>>('question/knows/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/knows/delete', data)
}
