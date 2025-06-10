import type { BasicFetchResult } from '@/types/request.ts'

/**
 * 章节文件 API JS
 */

/**
 * 获取章节文件分页列表
 */
export function getList(params?: Recordable) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/periodsFile/index', { params })
}

/**
 * 添加章节文件
 */
export function save(data: Recordable) {
  return useHttp.Post<ResOptions>('course/periodsFile/save', data)
}

/**
 * 更新章节文件数据
 */
export function update(id: number, data?: Recordable) {
  return useHttp.Put<ResOptions>(`course/periodsFile/update/${id}`, data)
}

/**
 * 读取章节文件
 */
export function read(id: number) {
  return useHttp.Get<ResOptions>(`course/periodsFile/read/${id}`)
}

/**
 * 将章节文件删除，有软删除则移动到回收站
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('course/periodsFile/delete', data)
}
