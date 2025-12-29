import { request } from '@/libs/request'

/**
 * 抽奖名单 API
 */

/**
 * 获取抽奖名单分页列表
 * @returns {Promise<BasicFetchResult<OperationLotteryUserItem>>} 返回分页数据列表，包含抽奖名单数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/lotteryUser/index',
    params,
  })
}

/**
 * 添加抽奖名单
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的抽奖名单数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/lotteryUser/save',
    data,
  })
}

/**
 * 更新抽奖名单数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/lotteryUser/update/${id}`,
    data,
  })
}

/**
 * 读取抽奖名单
 * @returns {Promise<ResOptions<OperationLotteryUserItem>>} 返回指定的抽奖名单数据
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/lotteryUser/read',
    data,
  })
}

/**
 * 删除抽奖名单
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/lotteryUser/delete',
    data,
  })
}

/**
 * 从回收站获取抽奖名单数据列表
 * @returns {Promise<ResOptions<OperationLotteryUserItem[]>>} 返回回收站中的抽奖名单数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'operation/lotteryUser/recycle',
    params,
  })
}

/**
 * 恢复抽奖名单数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'operation/lotteryUser/recovery',
    data,
  })
}

/**
 * 真实删除抽奖名单
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'operation/lotteryUser/realDelete',
    data,
  })
}
