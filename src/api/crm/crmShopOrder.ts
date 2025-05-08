import { request } from '@/libs/request'

/**
 * 订单管理 API JS
 */

/**
 * 获取订单管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'crm/shopOrder/index',
    params,
  })
}

/**
 * 添加订单管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'crm/shopOrder/save',
    data,
  })
}

/**
 * 更新订单管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `crm/shopOrder/update/${id}`,
    data,
  })
}

/**
 * 读取订单管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'crm/shopOrder/read',
    data,
  })
}

/**
 * 将订单管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'crm/shopOrder/delete',
    data,
  })
}
