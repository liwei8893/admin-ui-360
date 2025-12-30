import type { BasicFetchResult } from '@/types/request'

/**
 * 课程门店关联 API
 */

/**
 * 获取课程门店关联分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/shop/index', { params })
}

/**
 * 添加课程门店关联
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('course/shop/save', data)
}

/**
 * 更新课程门店关联数据
 */
export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`course/shop/update/${id}`, data)
}

/**
 * 读取课程门店关联详情
 */
export function read(data = {}) {
  return useHttp.Get<ResOptions<Recordable>>('course/shop/read', data)
}

/**
 * 删除课程门店关联
 */
export function deletes(data) {
  return useHttp.Delete<ResOptions>('course/shop/delete', data)
}

/**
 * 从回收站获取课程门店关联数据列表
 */
export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<Recordable[]>>('course/shop/recycle', { params })
}

/**
 * 恢复课程门店关联数据
 */
export function recoverys(data) {
  return useHttp.Put<ResOptions>('course/shop/recovery', data)
}

/**
 * 真实删除课程门店关联（永久删除）
 */
export function realDeletes(data) {
  return useHttp.Delete<ResOptions>('course/shop/realDelete', data)
}
