import type { BasicFetchResult } from '@/types/request'

/**
 * 抽奖管理 API
 */

export interface OperationLotteryItem {
  id: number
  name: string
  desc: string
  start_time: string
  end_time: string
  total_count: number
  per_count: number
  status: number
  create_time: string
  update_time: string
}

/**
 * 获取抽奖管理分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<OperationLotteryItem>>>('operation/lottery/index', { params })
}

/**
 * 添加抽奖管理
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('operation/lottery/save', data)
}

/**
 * 更新抽奖管理数据
 */
export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`operation/lottery/update/${id}`, data)
}

/**
 * 读取抽奖管理
 */
export function read(data = {}) {
  return useHttp.Post<ResOptions<OperationLotteryItem>>('operation/lottery/read', data)
}

/**
 * 删除抽奖管理
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/lottery/delete', data)
}

/**
 * 从回收站获取抽奖管理数据列表
 */
export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<OperationLotteryItem[]>>('operation/lottery/recycle', { params })
}

/**
 * 恢复抽奖管理数据
 */
export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('operation/lottery/recovery', data)
}

/**
 * 真实删除抽奖管理
 */
export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/lottery/realDelete', data)
}
