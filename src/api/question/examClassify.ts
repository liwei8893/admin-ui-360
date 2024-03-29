import { request } from '@/libs/request'

/**
 * 试卷分类 API JS
 */

/**
 * 获取试卷分类列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/examClassify/index',
    params,
  })
}

/**
 * 获取试卷分类选择树
 * @returns
 */
export function tree() {
  return request.get({
    url: 'question/examClassify/tree',
  })
}

/**
 * 添加试卷分类
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'question/examClassify/save',
    data,
  })
}

/**
 * 更新试卷分类数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/examClassify/update/${id}`,
    data,
  })
}

/**
 * 读取试卷分类
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'question/examClassify/read',
    data,
  })
}

/**
 * 将试卷分类删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'question/examClassify/delete',
    data,
  })
}

/**
 * 从回收站获取试卷分类数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/examClassify/recycle',
    params,
  })
}

/**
 * 恢复试卷分类数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'question/examClassify/recovery',
    data,
  })
}

/**
 * 真实删除试卷分类
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/examClassify/realDelete',
    data,
  })
}
/**
 * 试卷分类导入
 * @returns
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'question/examClassify/import',
    data,
  })
}

/**
 * 试卷分类下载模板
 * @returns
 */
export function downloadTemplate() {
  return request.post({
    url: 'question/examClassify/downloadTemplate',
    responseType: 'blob',
  })
}

/**
 * 试卷分类导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'question/examClassify/export',
    responseType: 'blob',
    params,
  })
}

/**
 * 更改试卷分类数据
 * @returns
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'question/examClassify/changeStatus',
    data,
  })
}

/**
 * 修改试卷分类数值数据，自增自减
 * @returns
 */
export function numberOperation(data = {}) {
  return request.put({
    url: 'question/examClassify/numberOperation',
    data,
  })
}
