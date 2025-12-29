import { request } from '@/libs/request'

/**
 * 抽奖管理 API
 */

/**
 * 获取抽奖管理分页列表
 * @returns {Promise<BasicFetchResult<OperationLotteryItem>>} 返回分页数据列表，包含抽奖管理数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/lottery/index',
    params,
  })
}

/**
 * 添加抽奖管理
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的抽奖管理数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/lottery/save',
    data,
  })
}

/**
 * 更新抽奖管理数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/lottery/update/${id}`,
    data,
  })
}

/**
 * 读取抽奖管理
 * @returns {Promise<ResOptions<OperationLotteryItem>>} 返回指定的抽奖管理数据
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/lottery/read',
    data,
  })
}

/**
 * 删除抽奖管理
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/lottery/delete',
    data,
  })
}

/**
 * 从回收站获取抽奖管理数据列表
 * @returns {Promise<ResOptions<OperationLotteryItem[]>>} 返回回收站中的抽奖管理数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'operation/lottery/recycle',
    params,
  })
}

/**
 * 恢复抽奖管理数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'operation/lottery/recovery',
    data,
  })
}

/**
 * 真实删除抽奖管理
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'operation/lottery/realDelete',
    data,
  })
}
