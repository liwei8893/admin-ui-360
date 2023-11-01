import { request } from '@/libs/request'

/**
 * 抽奖名单 API JS
 */

/**
 * 获取抽奖名单分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/lotteryUser/index',
    params,
  })
}

/**
 * 添加抽奖名单
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/lotteryUser/save',
    data,
  })
}

/**
 * 更新抽奖名单数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/lotteryUser/update/${id}`,
    data,
  })
}

/**
 * 读取抽奖名单
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/lotteryUser/read',
    data,
  })
}

/**
 * 将抽奖名单删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/lotteryUser/delete',
    data,
  })
}

/**
 * 从回收站获取抽奖名单数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'operation/lotteryUser/recycle',
    params,
  })
}

/**
 * 恢复抽奖名单数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'operation/lotteryUser/recovery',
    data,
  })
}

/**
 * 真实删除抽奖名单
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'operation/lotteryUser/realDelete',
    data,
  })
}
