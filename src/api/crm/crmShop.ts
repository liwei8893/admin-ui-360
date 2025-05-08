import { request } from '@/libs/request'

/**
 * 商品管理 API JS
 */

/**
 * 获取商品管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'crm/shop/index',
    params,
  })
}

/**
 * 添加商品管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'crm/shop/save',
    data,
  })
}

/**
 * 更新商品管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `crm/shop/update/${id}`,
    data,
  })
}

/**
 * 读取商品管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'crm/shop/read',
    data,
  })
}

/**
 * 将商品管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'crm/shop/delete',
    data,
  })
}
