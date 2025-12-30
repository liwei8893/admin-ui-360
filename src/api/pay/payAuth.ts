import type { BasicFetchResult } from '@/types/request'

export interface PayAuthItem {
  id: number
  name: string
  app_id: string
  app_secret: string
  type: number
  status: number
  create_time: string
  update_time: string
}

export function getSelect(params = {}) {
  return useHttp.Get<ResOptions>('pay/auth/getSelect', { params })
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<PayAuthItem>>>('pay/auth/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('pay/auth/save', data)
}

export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`pay/auth/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Get<ResOptions<PayAuthItem>>('pay/auth/read', { params: data })
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/auth/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<PayAuthItem[]>>('pay/auth/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('pay/auth/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/auth/realDelete', data)
}
