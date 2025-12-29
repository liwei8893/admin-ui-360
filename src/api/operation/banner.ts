import { request } from '@/libs/request'

/**
 * 轮播管理 API
 */

/**
 * 获取轮播管理分页列表
 * @returns {Promise<BasicFetchResult<OperationBannerItem>>} 返回分页数据列表，包含轮播管理数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/banner/index',
    params,
  })
}

/**
 * 添加轮播管理
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的轮播管理数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/banner/save',
    data,
  })
}

/**
 * 更新轮播管理数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/banner/update/${id}`,
    data,
  })
}

/**
 * 读取轮播管理
 * @returns {Promise<ResOptions<OperationBannerItem>>} 返回指定的轮播管理数据
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/banner/read',
    data,
  })
}

/**
 * 删除轮播管理
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/banner/delete',
    data,
  })
}
