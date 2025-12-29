import type { BasicFetchResult } from '@/types/request.ts'

/**
 * 用户下载文件记录 API
 */

/**
 * 获取用户下载文件记录分页列表
 * @param {Recordable} params 查询参数
 * @returns {Promise<ResOptions<BasicFetchResult<Recordable>>>} 返回用户下载文件记录分页列表
 */
export function getList(params?: Recordable) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('users/userDownloadFileLog/index', { params })
}

/**
 * 读取用户下载文件记录详情
 * @param {number} id 记录ID
 * @returns {Promise<ResOptions>} 返回用户下载文件记录详情
 */
export function read(id: number) {
  return useHttp.Get<ResOptions>(`users/userDownloadFileLog/read/${id}`)
}

/**
 * 导出用户下载文件记录
 * @param {Recordable} data 导出参数
 * @returns {Promise<ResOptions>} 返回导出结果
 */
export function exportExcel(data?: Recordable) {
  return useHttp.Post<ResOptions>('users/userDownloadFileLog/export', data)
}
