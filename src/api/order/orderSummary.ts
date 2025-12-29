import { request } from '@/libs/request'

/**
 * 核单记录 API
 */

/**
 * 获取核单记录分页列表
 * @returns {Promise<BasicFetchResult<OrderSummaryItem>>} 返回分页数据列表，包含核单记录数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'order/summary/index',
    params,
  })
}

/**
 * 添加核单记录
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的核单记录数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'order/summary/save',
    data,
  })
}

/**
 * 更新核单记录数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `order/summary/update/${id}`,
    data,
  })
}

/**
 * 读取核单记录
 * @returns {Promise<ResOptions<OrderSummaryItem>>} 返回指定的核单记录数据
 */
export function read(data = {}) {
  return request.get({
    url: 'order/summary/read',
    data,
  })
}

/**
 * 删除核单记录
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'order/summary/delete',
    data,
  })
}

/**
 * 从回收站获取核单记录数据列表
 * @returns {Promise<ResOptions<OrderSummaryItem[]>>} 返回回收站中的核单记录数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'order/summary/recycle',
    params,
  })
}

/**
 * 恢复核单记录数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'order/summary/recovery',
    data,
  })
}

/**
 * 真实删除核单记录
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'order/summary/realDelete',
    data,
  })
}

/**
 * 核单记录导出
 * @returns {Promise<Blob>} 返回导出的Excel文件blob
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'order/summary/export',
    responseType: 'blob',
    params,
  })
}

/**
 * 分配核单人员
 * @param data - 分配数据
 * @returns {Promise<ResOptions>} 返回分配操作结果
 */
export function setSummaryAdmin(data) {
  return request.post({
    url: 'order/summary/setSummaryAdmin',
    data,
  })
}
