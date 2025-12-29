import { request } from '@/libs/request'

/**
 * 知识分类 API
 */

/**
 * 获取知识分类分页列表
 * @returns {Promise<BasicFetchResult<AiKnowsClassifyItem>>} 返回分页数据列表，包含知识分类数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'ai/knowsClassify/index',
    params,
  })
}

/**
 * 获取知识分类树形结构
 * @returns {Promise<ResOptions<AiKnowsClassifyTree[]>>} 返回树形结构数据，用于层级展示知识分类
 */
export function tree(params = {}) {
  return request.get({
    url: 'ai/knowsClassify/tree',
    params,
  })
}

/**
 * 添加知识分类
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的知识分类数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'ai/knowsClassify/save',
    data,
  })
}

/**
 * 更新知识分类数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `ai/knowsClassify/update/${id}`,
    data,
  })
}

/**
 * 读取知识分类
 * @returns {Promise<ResOptions<AiKnowsClassifyItem>>} 返回指定的知识分类数据
 */
export function read(data = {}) {
  return request.get({
    url: 'ai/knowsClassify/read',
    data,
  })
}

/**
 * 删除知识分类
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'ai/knowsClassify/delete',
    data,
  })
}

/**
 * 更改知识分类状态
 * @returns {Promise<ResOptions>} 返回状态更改操作结果
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'ai/knowsClassify/changeStatus',
    data,
  })
}
