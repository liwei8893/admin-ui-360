import { request } from '@/libs/request'

/**
 * 试卷表 API
 */

/**
 * 获取试卷表分页列表
 * @returns {Promise<BasicFetchResult<ExamItem>>} 返回分页数据列表，包含试卷表数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/exam/index',
    params,
  })
}

/**
 * 添加试卷表
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的试卷表数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'question/exam/save',
    data,
  })
}

/**
 * 更新试卷表数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/exam/update/${id}`,
    data,
  })
}

/**
 * 读取试卷表
 * @returns {Promise<ResOptions<ExamItem>>} 返回指定的试卷表数据
 */
export function read(data = {}) {
  return request.get({
    url: 'question/exam/read',
    data,
  })
}

/**
 * 删除试卷表
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'question/exam/delete',
    data,
  })
}

/**
 * 从回收站获取试卷表数据列表
 * @returns {Promise<ResOptions<ExamItem[]>>} 返回回收站中的试卷表数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/exam/recycle',
    params,
  })
}

/**
 * 恢复试卷表数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'question/exam/recovery',
    data,
  })
}

/**
 * 真实删除试卷表
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/exam/realDelete',
    data,
  })
}

/**
 * 更改试卷排序
 * @param data - 排序数据
 * @returns {Promise<ResOptions>} 返回排序修改操作结果
 */
export function changeSort(data: { id: number, sort: number }) {
  return request.put({
    url: 'question/exam/changeSort',
    data,
  })
}
