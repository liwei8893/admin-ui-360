import type { BasicFetchResult } from '@/types/request'

export interface PayConfigItem {
  id: number
  name: string
  pay_type: string
  app_id: string
  status: number
  create_time: string
  update_time: string
}

export function getSelect(params = {}) {
  return useHttp.Get<ResOptions>('pay/config/getSelect', { params })
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<PayConfigItem>>>('pay/config/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('pay/config/save', data)
}

export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`pay/config/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Get<ResOptions<PayConfigItem>>('pay/config/read', { params: data })
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/config/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<PayConfigItem[]>>('pay/config/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('pay/config/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('pay/config/realDelete', data)
}
