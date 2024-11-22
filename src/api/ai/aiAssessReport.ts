import { request } from '@/libs/request'

/**
 * 评测报告 API JS
 */

/**
 * 获取评测报告分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'ai/assessReport/index',
    params,
  })
}

/**
 * 添加评测报告
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'ai/assessReport/save',
    data,
  })
}

/**
 * 更新评测报告数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `ai/assessReport/update/${id}`,
    data,
  })
}

/**
 * 读取评测报告
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'ai/assessReport/read',
    data,
  })
}

/**
 * 将评测报告删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'ai/assessReport/delete',
    data,
  })
}

/**
 * 评测报告导入
 * @returns
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'ai/assessReport/import',
    data,
  })
}

/**
 * 评测报告下载模板
 * @returns
 */
export function downloadTemplate() {
  return request.post({
    url: 'ai/assessReport/downloadTemplate',
    responseType: 'blob',
  })
}

/**
 * 评测报告导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'ai/assessReport/export',
    responseType: 'blob',
    params,
  })
}

/**
 * 从回收站获取评测报告数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'ai/assessReport/recycle',
    params,
  })
}

/**
 * 恢复评测报告数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'ai/assessReport/recovery',
    data,
  })
}

/**
 * 真实删除评测报告
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'ai/assessReport/realDelete',
    data,
  })
}
