import { request } from '@/libs/request'

/**
 * 用户备注 API JS
 */

/**
 * 获取用户备注分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'users/userRemark/index',
    params,
  })
}

/**
 * 添加用户备注
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'users/userRemark/save',
    data,
  })
}

/**
 * 更新用户备注数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `users/userRemark/update/${id}`,
    data,
  })
}

/**
 * 读取用户备注
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'users/userRemark/read',
    data,
  })
}

/**
 * 将用户备注删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'users/userRemark/delete',
    data,
  })
}

/**
 * 从回收站获取用户备注数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'users/userRemark/recycle',
    params,
  })
}

/**
 * 恢复用户备注数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'users/userRemark/recovery',
    data,
  })
}

/**
 * 真实删除用户备注
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'users/userRemark/realDelete',
    data,
  })
}
/**
 * 用户备注导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'users/userRemark/export',
    responseType: 'blob',
    params,
  })
}
