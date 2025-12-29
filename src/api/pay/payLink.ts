import { request } from '@/libs/request'

/**
 * 付款链接 API
 */

/**
 * 获取付款链接分页列表
 * @returns {Promise<BasicFetchResult<PayLinkItem>>} 返回分页数据列表，包含付款链接数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/link/index',
    params,
  })
}

/**
 * 添加付款链接
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的付款链接数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/link/save',
    data,
  })
}

/**
 * 更新付款链接数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/link/update/${id}`,
    data,
  })
}

/**
 * 读取付款链接
 * @returns {Promise<ResOptions<PayLinkItem>>} 返回指定的付款链接数据
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/link/read',
    data,
  })
}

/**
 * 从回收站获取付款链接数据列表
 * @returns {Promise<ResOptions<PayLinkItem[]>>} 返回回收站中的付款链接数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/link/recycle',
    params,
  })
}

/**
 * 恢复付款链接数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/link/recovery',
    data,
  })
}

/**
 * 真实删除付款链接
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/link/realDelete',
    data,
  })
}

/**
 * 删除付款链接
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/link/delete',
    data,
  })
}
