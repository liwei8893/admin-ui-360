import type { BasicFetchResult } from '@/types/request'

export interface VolumeItem {
  id: number
  title: string
  course_id: number
  price: number
  status: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<VolumeItem>>>('question/denseVolume/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('question/denseVolume/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`question/denseVolume/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<VolumeItem>>('question/denseVolume/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/denseVolume/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<VolumeItem[]>>('question/denseVolume/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('question/denseVolume/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('question/denseVolume/realDelete', data)
}
