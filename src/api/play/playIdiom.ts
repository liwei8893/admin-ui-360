import type { BasicFetchResult } from '@/types/request'

export interface PlayIdiomItem {
  id: number
  word: string
  pinyin: string
  explanation: string
  example: string
  create_time: string
  update_time: string
}

export function getMaxId() {
  return useHttp.Get<ResOptions<{ maxId: number }>>('play/idiom/getMaxId')
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<PlayIdiomItem>>>('play/idiom/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('play/idiom/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`play/idiom/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Post<ResOptions<PlayIdiomItem>>('play/idiom/read', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('play/idiom/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<PlayIdiomItem[]>>('play/idiom/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('play/idiom/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('play/idiom/realDelete', data)
}
