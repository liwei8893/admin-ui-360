/**
 * 评测报告 API JS
 */

import type { BasicFetchResult } from '@/types/request.ts'

/**
 * 获取评测报告分页列表
 */
export function getList(params?: Recordable) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('ai/assessReport/index', { params })
}

/**
 * 添加评测报告
 */
export function save(data: any) {
  return useHttp.Post<ResOptions>('ai/assessReport/save', data)
}

/**
 * 更新评测报告数据
 */
export function update(id: number, data: any) {
  return useHttp.Put<ResOptions>(`ai/assessReport/update/${id}`, data)
}

/**
 * 读取评测报告
 */
export function read(params?: any) {
  return useHttp.Get<ResOptions<any>>('ai/assessReport/read', { params })
}

/**
 * 将评测报告删除，有软删除则移动到回收站
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('ai/assessReport/delete', data)
}

/**
 * 评测报告导入
 */
export function importExcel(data?: any) {
  return useHttp.Post('ai/assessReport/import', data)
}

/**
 * 评测报告下载模板
 */
export function downloadTemplate() {
  return useHttp.Post<ResOptions>('ai/assessReport/downloadTemplate')
}

/**
 * 评测报告导出
 */
export function exportExcel(data?: any) {
  return useHttp.Post<ResOptions>('ai/assessReport/export', data)
}

/**
 * 从回收站获取评测报告数据列表
 */
export function getRecycleList(params?: any) {
  return useHttp.Get<ResOptions<BasicFetchResult<any>>>('ai/assessReport/recycle', { params })
}

/**
 * 恢复评测报告数据
 */
export function recoverys(data?: any) {
  return useHttp.Put<ResOptions>('ai/assessReport/recovery', data)
}

/**
 * 真实删除评测报告
 */
export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('ai/assessReport/realDelete', data)
}
