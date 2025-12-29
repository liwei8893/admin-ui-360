import { request } from '@/libs/request'

/**
 * 试卷分类 API
 */

/**
 * 获取试卷分类列表
 * @returns {Promise<BasicFetchResult<ExamClassifyItem>>} 返回分页数据列表，包含试卷分类数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/examClassify/index',
    params,
  })
}

/**
 * 获取试卷分类选择树
 * @returns {Promise<ResOptions<ExamClassifyItem[]>>} 返回试卷分类树形结构数据
 */
export function tree() {
  return request.get({
    url: 'question/examClassify/tree',
  })
}

/**
 * 添加试卷分类
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的试卷分类数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'question/examClassify/save',
    data,
  })
}

/**
 * 更新试卷分类数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/examClassify/update/${id}`,
    data,
  })
}

/**
 * 读取试卷分类
 * @returns {Promise<ResOptions<ExamClassifyItem>>} 返回指定的试卷分类数据
 */
export function read(data = {}) {
  return request.get({
    url: 'question/examClassify/read',
    data,
  })
}

/**
 * 删除试卷分类
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'question/examClassify/delete',
    data,
  })
}

/**
 * 从回收站获取试卷分类数据列表
 * @returns {Promise<ResOptions<ExamClassifyItem[]>>} 返回回收站中的试卷分类数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/examClassify/recycle',
    params,
  })
}

/**
 * 恢复试卷分类数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'question/examClassify/recovery',
    data,
  })
}

/**
 * 真实删除试卷分类
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/examClassify/realDelete',
    data,
  })
}

/**
 * 试卷分类导入
 * @param data - 导入数据
 * @returns {Promise<ResOptions>} 返回导入操作结果
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'question/examClassify/import',
    data,
  })
}

/**
 * 试卷分类下载模板
 * @returns {Promise<Blob>} 返回模板文件blob
 */
export function downloadTemplate() {
  return request.post({
    url: 'question/examClassify/downloadTemplate',
    responseType: 'blob',
  })
}

/**
 * 试卷分类导出
 * @param params - 导出参数
 * @returns {Promise<Blob>} 返回导出的Excel文件blob
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'question/examClassify/export',
    responseType: 'blob',
    params,
  })
}

/**
 * 更改试卷分类状态
 * @param data - 状态数据
 * @returns {Promise<ResOptions>} 返回状态修改操作结果
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'question/examClassify/changeStatus',
    data,
  })
}

/**
 * 修改试卷分类数值数据，自增自减
 * @param data - 操作数据
 * @returns {Promise<ResOptions>} 返回数值操作结果
 */
export function numberOperation(data = {}) {
  return request.put({
    url: 'question/examClassify/numberOperation',
    data,
  })
}
