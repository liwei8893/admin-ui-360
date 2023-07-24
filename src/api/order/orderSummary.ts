import { request } from '@/libs/request'

/**
 * 核单记录 API JS
 */

/**
 * 获取核单记录分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'order/summary/index',
    params,
  })
}

/**
 * 添加核单记录
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'order/summary/save',
    data,
  })
}

/**
 * 更新核单记录数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `order/summary/update/${id}`,
    data,
  })
}

/**
 * 读取核单记录
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'order/summary/read',
    data,
  })
}

/**
 * 将核单记录删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'order/summary/delete',
    data,
  })
}

/**
 * 从回收站获取核单记录数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'order/summary/recycle',
    params,
  })
}

/**
 * 恢复核单记录数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'order/summary/recovery',
    data,
  })
}

/**
 * 真实删除核单记录
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'order/summary/realDelete',
    data,
  })
}
/**
 * 核单记录导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'order/summary/export',
    responseType: 'blob',
    params,
  })
}
// 分配核单人员
export function setSummaryAdmin(data) {
  return request.post({
    url: 'order/summary/setSummaryAdmin',
    data,
  })
}
