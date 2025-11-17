import type { BasicFetchResult } from '@/types/request.ts'

/**
 * 用户下载文件记录 API JS
 */

/**
 * 获取用户下载文件记录分页列表
 */
export function getList(params?: Recordable) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('users/userDownloadFileLog/index', { params })
}

/**
 * 读取用户下载文件记录
 */
export function read(id: number) {
  return useHttp.Get<ResOptions>(`users/userDownloadFileLog/read/${id}`)
}

/**
 * 用户下载文件记录导出
 */
export function exportExcel(data?: Recordable) {
  return useHttp.Post<ResOptions>('users/userDownloadFileLog/export', data)
}
