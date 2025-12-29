import { request } from '@/libs/request'

/**
 * 题目管理 API
 */

/**
 * 获取题目分页列表
 * @returns {Promise<BasicFetchResult<QuestionItem>>} 返回分页数据列表，包含题目数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/list/index',
    params,
  })
}

/**
 * 添加题目
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的题目数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'question/list/save',
    data,
  })
}

/**
 * 更新题目数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/list/update/${id}`,
    data,
  })
}

/**
 * 读取题目
 * @returns {Promise<ResOptions<QuestionItem>>} 返回指定的题目数据
 */
export function read(data = {}) {
  return request.get({
    url: 'question/list/read',
    data,
  })
}

/**
 * 删除题目
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'question/list/delete',
    data,
  })
}

/**
 * 从回收站获取题目数据列表
 * @returns {Promise<ResOptions<QuestionItem[]>>} 返回回收站中的题目数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/list/recycle',
    params,
  })
}

/**
 * 恢复题目数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'question/list/recovery',
    data,
  })
}

/**
 * 真实删除题目
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/list/realDelete',
    data,
  })
}

/**
 * 更改题目状态
 * @param data - 状态数据
 * @returns {Promise<ResOptions>} 返回状态修改操作结果
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'question/list/changeStatus',
    data,
  })
}

/**
 * 获取课程题目
 * @param params - 课程参数
 * @returns {Promise<ResOptions>} 返回课程题目数据
 */
export function getCourseQuestion(params) {
  return request.get({
    url: 'question/list/getCourseQuestion',
    params,
  })
}
