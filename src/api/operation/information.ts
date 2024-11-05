import { request } from '@/libs/request'

/**
 * 资讯列表 API JS
 */

/**
 * 获取资讯列表分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/information/index',
    params,
  })
}

/**
 * 添加资讯列表
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/information/save',
    data,
  })
}

/**
 * 更新资讯列表数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/information/update/${id}`,
    data,
  })
}

/**
 * 读取资讯列表
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/information/read',
    data,
  })
}

/**
 * 将资讯列表删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/information/delete',
    data,
  })
}
