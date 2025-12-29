import { request } from '@/libs/request'

/**
 * 题库管理 API
 */

/**
 * 获取题库管理分页列表
 * @returns {Promise<BasicFetchResult<KnowsItem>>} 返回分页数据列表，包含题库管理数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/knows/index',
    params,
  })
}

/**
 * 添加题库管理
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的题库管理数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'question/knows/save',
    data,
  })
}

/**
 * 更新题库管理数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/knows/update/${id}`,
    data,
  })
}

/**
 * 读取题库管理
 * @returns {Promise<ResOptions<KnowsItem>>} 返回指定的题库管理数据
 */
export function read(data = {}) {
  return request.get({
    url: 'question/knows/read',
    data,
  })
}

/**
 * 删除题库管理
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'question/knows/delete',
    data,
  })
}
