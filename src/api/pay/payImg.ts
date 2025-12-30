import type { BasicFetchResult } from '@/types/request'

export interface PayImgItem {
  id: number
  title: string
  image: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<PayImgItem>>>('pay/img/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('pay/img/save', data)
}

export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`pay/img/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Get<ResOptions<PayImgItem>>('pay/img/read', { params: data })
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/img/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<PayImgItem[]>>('pay/img/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('pay/img/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/img/realDelete', data)
}
