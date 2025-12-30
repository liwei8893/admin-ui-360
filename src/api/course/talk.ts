import type { BasicFetchResult } from '@/types/request'

/**
 * 讲一讲审核 API
 */

/**
 * 获取讲一讲审核分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/talk/index', { params })
}

/**
 * 添加讲一讲审核
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('course/talk/save', data)
}

/**
 * 更新讲一讲审核数据
 */
export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`course/talk/update/${id}`, data)
}

/**
 * 读取讲一讲审核详情
 */
export function read(data = {}) {
  return useHttp.Get<ResOptions<Recordable>>('course/talk/read', data)
}

/**
 * 将讲一讲审核删除，有软删除则移动到回收站
 */
export function deletes(data) {
  return useHttp.Delete<ResOptions>('course/talk/delete', data)
}
