import type { BasicFetchResult } from '@/types/request'

/**
 * 轮播管理 API
 */

export interface OperationBannerItem {
  id: number
  title: string
  image: string
  link: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

/**
 * 获取轮播管理分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<OperationBannerItem>>>('operation/banner/index', { params })
}

/**
 * 添加轮播管理
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('operation/banner/save', data)
}

/**
 * 更新轮播管理数据
 */
export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`operation/banner/update/${id}`, data)
}

/**
 * 读取轮播管理
 */
export function read(data = {}) {
  return useHttp.Post<ResOptions<OperationBannerItem>>('operation/banner/read', data)
}

/**
 * 删除轮播管理
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/banner/delete', data)
}
