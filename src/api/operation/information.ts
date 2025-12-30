import type { BasicFetchResult } from '@/types/request'

/**
 * 资讯列表 API
 */

export interface OperationInformationItem {
  id: number
  title: string
  cover: string
  content: string
  type_id: number
  view_count: number
  sort: number
  status: number
  create_time: string
  update_time: string
}

/**
 * 获取资讯列表分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<OperationInformationItem>>>('operation/information/index', { params })
}

/**
 * 添加资讯列表
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('operation/information/save', data)
}

/**
 * 更新资讯列表数据
 */
export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`operation/information/update/${id}`, data)
}

/**
 * 读取资讯列表
 */
export function read(data = {}) {
  return useHttp.Post<ResOptions<OperationInformationItem>>('operation/information/read', data)
}

/**
 * 删除资讯列表
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/information/delete', data)
}
