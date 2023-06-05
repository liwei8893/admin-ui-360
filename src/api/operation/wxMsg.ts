import { request } from '@/libs/request'

/**
 * 微信消息 API JS
 */

/**
 * 获取微信消息分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/wxMsg/index',
    params,
  })
}

/**
 * 添加微信消息
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/wxMsg/save',
    data,
  })
}

/**
 * 更新微信消息数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/wxMsg/update/${id}`,
    data,
  })
}

/**
 * 读取微信消息
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/wxMsg/read',
    data,
  })
}

/**
 * 将微信消息删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/wxMsg/delete',
    data,
  })
}
