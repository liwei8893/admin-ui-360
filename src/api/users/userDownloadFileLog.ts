import type { BasicFetchResult } from '@/types/request.ts'

export function getList(params?: Recordable) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('users/userDownloadFileLog/index', { params })
}

export function read(id: number) {
  return useHttp.Get<ResOptions>(`users/userDownloadFileLog/read/${id}`)
}

export function exportExcel(data?: Recordable) {
  return useHttp.Post<ResOptions>('users/userDownloadFileLog/export', data)
}
