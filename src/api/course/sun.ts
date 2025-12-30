import type { BasicFetchResult } from '@/types/request'

/**
 * 晒一晒 API
 */

/**
 * 获取晒一晒分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/sun/index', { params })
}

/**
 * 添加晒一晒
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('course/sun/save', data)
}

/**
 * 更新晒一晒数据
 */
export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`course/sun/update/${id}`, data)
}

/**
 * 读取晒一晒详情
 */
export function read(data = {}) {
  return useHttp.Get<ResOptions<Recordable>>('course/sun/read', data)
}

/**
 * 删除晒一晒
 */
export function deletes(data) {
  return useHttp.Delete<ResOptions>('course/sun/delete', data)
}
