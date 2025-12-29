import { request } from '@/libs/request'

/**
 * 题目管理 API
 */

/**
 * 获取题目管理分页列表
 * @returns {Promise<BasicFetchResult<AiQuestionItem>>} 返回分页数据列表，包含题目管理数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'ai/question/index',
    params,
  })
}

/**
 * 添加题目管理
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的题目管理数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'ai/question/save',
    data,
  })
}

/**
 * 更新题目管理数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `ai/question/update/${id}`,
    data,
  })
}

/**
 * 读取题目管理
 * @returns {Promise<ResOptions<AiQuestionItem>>} 返回指定的题目管理数据
 */
export function read(data = {}) {
  return request.get({
    url: 'ai/question/read',
    data,
  })
}

/**
 * 将题目管理删除，有软删除则移动到回收站
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'ai/question/delete',
    data,
  })
}

/**
 * 从回收站获取题目管理数据列表
 * @returns {Promise<ResOptions<AiQuestionItem[]>>} 返回回收站中的题目管理数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'ai/question/recycle',
    params,
  })
}

/**
 * 恢复题目管理数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'ai/question/recovery',
    data,
  })
}

/**
 * 真实删除题目管理
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'ai/question/realDelete',
    data,
  })
}

/**
 * 更改题目管理数据状态
 * @returns {Promise<ResOptions>} 返回状态更改操作结果
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'ai/question/changeStatus',
    data,
  })
}

/**
 * 更改题目管理数据排序
 * @returns {Promise<ResOptions>} 返回排序更改操作结果
 */
export function changeSort(data: { id: number, sort: number }) {
  return request.put({
    url: 'ai/question/changeSort',
    data,
  })
}
