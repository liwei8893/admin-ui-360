import { request } from '@/libs/request'

/**
 * 抽奖奖品 API
 */

/**
 * 获取抽奖奖品分页列表
 * @returns {Promise<BasicFetchResult<OperationLotteryPrizeItem>>} 返回分页数据列表，包含抽奖奖品数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/lotteryPrize/index',
    params,
  })
}

/**
 * 添加抽奖奖品
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的抽奖奖品数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/lotteryPrize/save',
    data,
  })
}

/**
 * 更新抽奖奖品数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/lotteryPrize/update/${id}`,
    data,
  })
}

/**
 * 读取抽奖奖品
 * @returns {Promise<ResOptions<OperationLotteryPrizeItem>>} 返回指定的抽奖奖品数据
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/lotteryPrize/read',
    data,
  })
}

/**
 * 删除抽奖奖品
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/lotteryPrize/delete',
    data,
  })
}

/**
 * 从回收站获取抽奖奖品数据列表
 * @returns {Promise<ResOptions<OperationLotteryPrizeItem[]>>} 返回回收站中的抽奖奖品数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'operation/lotteryPrize/recycle',
    params,
  })
}

/**
 * 恢复抽奖奖品数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'operation/lotteryPrize/recovery',
    data,
  })
}

/**
 * 真实删除抽奖奖品
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'operation/lotteryPrize/realDelete',
    data,
  })
}
