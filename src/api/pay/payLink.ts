import type { BasicFetchResult } from '@/types/request'

export interface PayLinkItem {
  id: number
  title: string
  url: string
  qr_code: string
  status: number
  create_time: string
  update_time: string
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<PayLinkItem>>>('pay/link/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('pay/link/save', data)
}

export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`pay/link/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Get<ResOptions<PayLinkItem>>('pay/link/read', { params: data })
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<PayLinkItem[]>>('pay/link/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('pay/link/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/link/realDelete', data)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/link/delete', data)
}
