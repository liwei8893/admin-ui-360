import type { BasicFetchResult } from '@/types/request.ts'

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('order/summary/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('order/summary/save', data)
}

export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`order/summary/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Get<ResOptions<Recordable>>('order/summary/read', { ...data })
}

export function deletes(data) {
  return useHttp.Delete<ResOptions>('order/summary/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<Recordable[]>>('order/summary/recycle', { params })
}

export function recoverys(data) {
  return useHttp.Put<ResOptions>('order/summary/recovery', data)
}

export function realDeletes(data) {
  return useHttp.Delete<ResOptions>('order/summary/realDelete', data)
}

export function setSummaryAdmin(data) {
  return useHttp.Post<ResOptions>('order/summary/setSummaryAdmin', data)
}
