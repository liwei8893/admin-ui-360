import type { BasicFetchResult } from '@/types/request'

export interface TagItem {
  id: number
  name: string
  color: string
  type: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<TagItem>>>('system/tag/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('system/tag/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`system/tag/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<TagItem>>('system/tag/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('system/tag/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<TagItem[]>>('system/tag/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('system/tag/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('system/tag/realDelete', data)
}

export function changeStatus(data = {}) {
  return useHttp.Put<ResOptions>('system/tag/changeStatus', data)
}

export function importExcel(data = {}) {
  return useHttp.Post<ResOptions>('system/tag/import', data)
}
