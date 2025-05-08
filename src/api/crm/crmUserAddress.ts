import { request } from '@/libs/request'

/**
 * 用户地址信息 API JS
 */

/**
 * 获取用户地址信息分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'crm/userAddress/index',
    params,
  })
}

/**
 * 添加用户地址信息
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'crm/userAddress/save',
    data,
  })
}

/**
 * 更新用户地址信息数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `crm/userAddress/update/${id}`,
    data,
  })
}

/**
 * 读取用户地址信息
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'crm/userAddress/read',
    data,
  })
}

/**
 * 将用户地址信息删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'crm/userAddress/delete',
    data,
  })
}
