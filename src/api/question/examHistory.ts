import { request } from '@/libs/request'

/**
 * 试卷记录 API
 */

/**
 * 获取试卷记录分页列表
 * @returns {Promise<BasicFetchResult<ExamHistoryItem>>} 返回分页数据列表，包含试卷记录数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/examHistory/index',
    params,
  })
}

/**
 * 添加试卷记录
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的试卷记录数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'question/examHistory/save',
    data,
  })
}

/**
 * 更新试卷记录数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/examHistory/update/${id}`,
    data,
  })
}

/**
 * 读取试卷记录
 * @returns {Promise<ResOptions<ExamHistoryItem>>} 返回指定的试卷记录数据
 */
export function read(data = {}) {
  return request.get({
    url: 'question/examHistory/read',
    data,
  })
}

/**
 * 删除试卷记录
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'question/examHistory/delete',
    data,
  })
}

/**
 * 从回收站获取试卷记录数据列表
 * @returns {Promise<ResOptions<ExamHistoryItem[]>>} 返回回收站中的试卷记录数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/examHistory/recycle',
    params,
  })
}

/**
 * 恢复试卷记录数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'question/examHistory/recovery',
    data,
  })
}

/**
 * 真实删除试卷记录
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/examHistory/realDelete',
    data,
  })
}

/**
 * 试卷记录导出
 * @param params - 导出参数
 * @returns {Promise<Blob>} 返回导出的Excel文件blob
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'question/examHistory/export',
    responseType: 'blob',
    params,
  })
}
