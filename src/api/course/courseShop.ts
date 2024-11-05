import { request } from '@/libs/request'

/**
 * shop API JS
 */

/**
 * 获取shop分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/shop/index',
    params,
  })
}

/**
 * 添加shop
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'course/shop/save',
    data,
  })
}

/**
 * 更新shop数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/shop/update/${id}`,
    data,
  })
}

/**
 * 读取shop
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'course/shop/read',
    data,
  })
}

/**
 * 将shop删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'course/shop/delete',
    data,
  })
}

/**
 * 从回收站获取shop数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'course/shop/recycle',
    params,
  })
}

/**
 * 恢复shop数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'course/shop/recovery',
    data,
  })
}

/**
 * 真实删除shop
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'course/shop/realDelete',
    data,
  })
}
