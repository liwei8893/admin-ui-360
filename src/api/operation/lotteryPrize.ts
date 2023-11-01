import { request } from '@/libs/request'

/**
 * 抽奖奖品 API JS
 */

/**
 * 获取抽奖奖品分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/lotteryPrize/index',
    params,
  })
}

/**
 * 添加抽奖奖品
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/lotteryPrize/save',
    data,
  })
}

/**
 * 更新抽奖奖品数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/lotteryPrize/update/${id}`,
    data,
  })
}

/**
 * 读取抽奖奖品
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/lotteryPrize/read',
    data,
  })
}

/**
 * 将抽奖奖品删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/lotteryPrize/delete',
    data,
  })
}

/**
 * 从回收站获取抽奖奖品数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'operation/lotteryPrize/recycle',
    params,
  })
}

/**
 * 恢复抽奖奖品数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'operation/lotteryPrize/recovery',
    data,
  })
}

/**
 * 真实删除抽奖奖品
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'operation/lotteryPrize/realDelete',
    data,
  })
}
