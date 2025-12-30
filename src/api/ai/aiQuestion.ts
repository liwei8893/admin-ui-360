import type { BasicFetchResult } from '@/types/request'

/**
 * 题目管理 API
 */

/**
 * 获取题目管理分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('ai/question/index', { params })
}

/**
 * 添加题目管理
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('ai/question/save', data)
}

/**
 * 更新题目管理数据
 */
export function update(id: any, data = {}) {
  return useHttp.Put<ResOptions>(`ai/question/update/${id}`, data)
}

/**
 * 读取题目管理
 */
export function read(data = {}) {
  return useHttp.Get<ResOptions<Recordable>>('ai/question/read', { params: data })
}

/**
 * 将题目管理删除，有软删除则移动到回收站
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('ai/question/delete', data)
}

/**
 * 从回收站获取题目管理数据列表
 */
export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<Recordable[]>>('ai/question/recycle', { params })
}

/**
 * 恢复题目管理数据
 */
export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('ai/question/recovery', data)
}

/**
 * 真实删除题目管理
 */
export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('ai/question/realDelete', data)
}

/**
 * 更改题目管理数据状态
 */
export function changeStatus(data = {}) {
  return useHttp.Put<ResOptions>('ai/question/changeStatus', data)
}

/**
 * 更改题目管理数据排序
 */
export function changeSort(data: { id: number, sort: number }) {
  return useHttp.Put<ResOptions>('ai/question/changeSort', data)
}
