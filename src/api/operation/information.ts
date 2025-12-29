import { request } from '@/libs/request'

/**
 * 资讯列表 API
 */

/**
 * 获取资讯列表分页列表
 * @returns {Promise<BasicFetchResult<OperationInformationItem>>} 返回分页数据列表，包含资讯列表数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/information/index',
    params,
  })
}

/**
 * 添加资讯列表
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的资讯列表数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/information/save',
    data,
  })
}

/**
 * 更新资讯列表数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/information/update/${id}`,
    data,
  })
}

/**
 * 读取资讯列表
 * @returns {Promise<ResOptions<OperationInformationItem>>} 返回指定的资讯列表数据
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/information/read',
    data,
  })
}

/**
 * 删除资讯列表
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/information/delete',
    data,
  })
}
