import { request } from '@/libs/request'

/**
 * 付款链接 API JS
 */

/**
 * 获取付款链接分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/link/index',
    params,
  })
}

/**
 * 添加付款链接
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/link/save',
    data,
  })
}

/**
 * 更新付款链接数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/link/update/${id}`,
    data,
  })
}

/**
 * 读取付款链接
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/link/read',
    data,
  })
}

/**
 * 从回收站获取付款链接数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/link/recycle',
    params,
  })
}

/**
 * 恢复付款链接数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/link/recovery',
    data,
  })
}

/**
 * 真实删除付款链接
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/link/realDelete',
    data,
  })
}
/**
 * 将付款链接删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/link/delete',
    data,
  })
}
