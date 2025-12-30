import type { BasicFetchResult } from '@/types/request'

/**
 * 抽奖奖品 API
 */

export interface OperationLotteryPrizeItem {
  id: number
  lottery_id: number
  name: string
  image: string
  type: number
  value: number
  probability: number
  total_count: number
  remain_count: number
  sort: number
  status: number
  create_time: string
  update_time: string
}

/**
 * 获取抽奖奖品分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<OperationLotteryPrizeItem>>>('operation/lotteryPrize/index', { params })
}

/**
 * 添加抽奖奖品
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('operation/lotteryPrize/save', data)
}

/**
 * 更新抽奖奖品数据
 */
export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`operation/lotteryPrize/update/${id}`, data)
}

/**
 * 读取抽奖奖品
 */
export function read(data = {}) {
  return useHttp.Post<ResOptions<OperationLotteryPrizeItem>>('operation/lotteryPrize/read', data)
}

/**
 * 删除抽奖奖品
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/lotteryPrize/delete', data)
}

/**
 * 从回收站获取抽奖奖品数据列表
 */
export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<OperationLotteryPrizeItem[]>>('operation/lotteryPrize/recycle', { params })
}

/**
 * 恢复抽奖奖品数据
 */
export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('operation/lotteryPrize/recovery', data)
}

/**
 * 真实删除抽奖奖品
 */
export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/lotteryPrize/realDelete', data)
}
