import { request } from '@/libs/request'

/**
 * 抽奖管理 API JS
 */

/**
 * 获取抽奖管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/lottery/index',
    params,
  })
}

/**
 * 添加抽奖管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/lottery/save',
    data,
  })
}

/**
 * 更新抽奖管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/lottery/update/${id}`,
    data,
  })
}

/**
 * 读取抽奖管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/lottery/read',
    data,
  })
}

/**
 * 将抽奖管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/lottery/delete',
    data,
  })
}

/**
 * 从回收站获取抽奖管理数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'operation/lottery/recycle',
    params,
  })
}

/**
 * 恢复抽奖管理数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'operation/lottery/recovery',
    data,
  })
}

/**
 * 真实删除抽奖管理
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'operation/lottery/realDelete',
    data,
  })
}
