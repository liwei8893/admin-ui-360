import { request } from '@/libs/request'

/**
 * 标签管理 API
 */

/**
 * 获取标签管理分页列表
 * @returns {Promise<BasicFetchResult<TagItem>>} 返回分页数据列表，包含标签管理数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'system/tag/index',
    params,
  })
}

/**
 * 添加标签管理
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的标签管理数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'system/tag/save',
    data,
  })
}

/**
 * 更新标签管理数据
 * @param {number} id 标签ID
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `system/tag/update/${id}`,
    data,
  })
}

/**
 * 读取标签管理
 * @returns {Promise<ResOptions<TagItem>>} 返回指定的标签管理数据
 */
export function read(data = {}) {
  return request.get({
    url: 'system/tag/read',
    data,
  })
}

/**
 * 删除标签管理到回收站
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'system/tag/delete',
    data,
  })
}

/**
 * 从回收站获取标签管理数据列表
 * @returns {Promise<ResOptions<TagItem[]>>} 返回回收站中的标签管理数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'system/tag/recycle',
    params,
  })
}

/**
 * 恢复标签管理数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'system/tag/recovery',
    data,
  })
}

/**
 * 真实删除标签管理
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'system/tag/realDelete',
    data,
  })
}

/**
 * 更改标签管理状态
 * @returns {Promise<ResOptions>} 返回状态修改操作结果
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'system/tag/changeStatus',
    data,
  })
}

/**
 * 标签管理导入
 * @returns {Promise<ResOptions>} 返回导入操作结果
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'system/tag/import',
    data,
  })
}

/**
 * 标签管理下载模板
 * @returns {Promise<Blob>} 返回模板文件blob
 */
export function downloadTemplate() {
  return request.post({
    url: 'system/tag/downloadTemplate',
    responseType: 'blob',
  })
}

/**
 * 标签管理导出
 * @returns {Promise<Blob>} 返回导出文件blob
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'system/tag/export',
    responseType: 'blob',
    params,
  })
}
