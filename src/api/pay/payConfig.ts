import { request } from '@/libs/request'

/**
 * 商户配置 API
 */

/**
 * 获取商户配置下拉列表
 * @param params - 查询参数
 * @returns {Promise<ResOptions>} 返回商户配置下拉列表
 */
export function getSelect(params = {}) {
  return request.get({
    url: 'pay/config/getSelect',
    params,
  })
}

/**
 * 获取商户配置分页列表
 * @returns {Promise<BasicFetchResult<PayConfigItem>>} 返回分页数据列表，包含商户配置数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/config/index',
    params,
  })
}

/**
 * 添加商户配置
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的商户配置数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/config/save',
    data,
  })
}

/**
 * 更新商户配置数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/config/update/${id}`,
    data,
  })
}

/**
 * 读取商户配置
 * @returns {Promise<ResOptions<PayConfigItem>>} 返回指定的商户配置数据
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/config/read',
    data,
  })
}

/**
 * 删除商户配置
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/config/delete',
    data,
  })
}

/**
 * 从回收站获取商户配置数据列表
 * @returns {Promise<ResOptions<PayConfigItem[]>>} 返回回收站中的商户配置数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/config/recycle',
    params,
  })
}

/**
 * 恢复商户配置数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/config/recovery',
    data,
  })
}

/**
 * 真实删除商户配置
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/config/realDelete',
    data,
  })
}
