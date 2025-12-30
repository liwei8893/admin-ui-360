import type { BasicFetchResult } from '@/types/request'

/**
 * 抽奖名单 API
 */

export interface OperationLotteryUserItem {
  id: number
  lottery_id: number
  user_id: number
  prize_id: number
  status: number
  win_time: string
  create_time: string
  update_time: string
}

/**
 * 获取抽奖名单分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<OperationLotteryUserItem>>>('operation/lotteryUser/index', { params })
}

/**
 * 添加抽奖名单
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('operation/lotteryUser/save', data)
}

/**
 * 更新抽奖名单数据
 */
export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`operation/lotteryUser/update/${id}`, data)
}

/**
 * 读取抽奖名单
 */
export function read(data = {}) {
  return useHttp.Post<ResOptions<OperationLotteryUserItem>>('operation/lotteryUser/read', data)
}

/**
 * 删除抽奖名单
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/lotteryUser/delete', data)
}

/**
 * 从回收站获取抽奖名单数据列表
 */
export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<OperationLotteryUserItem[]>>('operation/lotteryUser/recycle', { params })
}

/**
 * 恢复抽奖名单数据
 */
export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('operation/lotteryUser/recovery', data)
}

/**
 * 真实删除抽奖名单
 */
export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/lotteryUser/realDelete', data)
}
