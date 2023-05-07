import { request } from '@/libs/request'

/**
 * 图片配置 API JS
 */

/**
 * 获取图片配置分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/img/index',
    params,
  })
}

/**
 * 添加图片配置
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/img/save',
    data,
  })
}

/**
 * 更新图片配置数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/img/update/${id}`,
    data,
  })
}

/**
 * 读取图片配置
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/img/read',
    data,
  })
}

/**
 * 将图片配置删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/img/delete',
    data,
  })
}

/**
 * 从回收站获取图片配置数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/img/recycle',
    params,
  })
}

/**
 * 恢复图片配置数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/img/recovery',
    data,
  })
}

/**
 * 真实删除图片配置
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/img/realDelete',
    data,
  })
}
