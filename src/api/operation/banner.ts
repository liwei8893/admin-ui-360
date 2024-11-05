import { request } from '@/libs/request'

/**
 * 轮播管理 API JS
 */

/**
 * 获取轮播管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/banner/index',
    params,
  })
}

/**
 * 添加轮播管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/banner/save',
    data,
  })
}

/**
 * 更新轮播管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/banner/update/${id}`,
    data,
  })
}

/**
 * 读取轮播管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/banner/read',
    data,
  })
}

/**
 * 将轮播管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/banner/delete',
    data,
  })
}
