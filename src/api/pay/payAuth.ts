import { request } from '@/libs/request'

/**
 * 公众号配置 API
 */

/**
 * 获取公众号配置下拉列表
 * @param params - 查询参数
 * @returns {Promise<ResOptions>} 返回公众号配置下拉列表
 */
export function getSelect(params = {}) {
  return request.get({
    url: 'pay/auth/getSelect',
    params,
  })
}

/**
 * 获取公众号配置分页列表
 * @returns {Promise<BasicFetchResult<PayAuthItem>>} 返回分页数据列表，包含公众号配置数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/auth/index',
    params,
  })
}

/**
 * 添加公众号配置
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的公众号配置数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/auth/save',
    data,
  })
}

/**
 * 更新公众号配置数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/auth/update/${id}`,
    data,
  })
}

/**
 * 读取公众号配置
 * @returns {Promise<ResOptions<PayAuthItem>>} 返回指定的公众号配置数据
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/auth/read',
    data,
  })
}

/**
 * 删除公众号配置
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/auth/delete',
    data,
  })
}

/**
 * 从回收站获取公众号配置数据列表
 * @returns {Promise<ResOptions<PayAuthItem[]>>} 返回回收站中的公众号配置数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/auth/recycle',
    params,
  })
}

/**
 * 恢复公众号配置数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/auth/recovery',
    data,
  })
}

/**
 * 真实删除公众号配置
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/auth/realDelete',
    data,
  })
}
