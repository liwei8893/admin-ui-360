import { request } from '@/libs/request'

/**
 * 标签管理 API JS
 */

/**
 * 获取标签管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'system/tag/index',
    params,
  })
}

/**
 * 添加标签管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'system/tag/save',
    data,
  })
}

/**
 * 更新标签管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `system/tag/update/${id}`,
    data,
  })
}

/**
 * 读取标签管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'system/tag/read',
    data,
  })
}

/**
 * 将标签管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'system/tag/delete',
    data,
  })
}

/**
 * 从回收站获取标签管理数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'system/tag/recycle',
    params,
  })
}

/**
 * 恢复标签管理数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'system/tag/recovery',
    data,
  })
}

/**
 * 真实删除标签管理
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'system/tag/realDelete',
    data,
  })
}
/**
 * 更改标签管理数据
 * @returns
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'system/tag/changeStatus',
    data,
  })
}

/**
 * 标签管理导入
 * @returns
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'system/tag/import',
    data,
  })
}

/**
 * 标签管理下载模板
 * @returns
 */
export function downloadTemplate() {
  return request.post({
    url: 'system/tag/downloadTemplate',
    responseType: 'blob',
  })
}

/**
 * 标签管理导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'system/tag/export',
    responseType: 'blob',
    params,
  })
}
