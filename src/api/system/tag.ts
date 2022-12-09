import { request } from '@/libs/request'

/**
 * 标签管理 API JS
 */

/**
 * 获取标签管理分页列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'system/tag/index',
  params,
})

/**
 * 添加标签管理
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'system/tag/save',
  data,
})

/**
 * 更新标签管理数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `system/tag/update/${id}`,
  data,
})

/**
 * 读取标签管理
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'system/tag/read',
  data,
})

/**
 * 将标签管理删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'system/tag/delete',
  data,
})

/**
 * 从回收站获取标签管理数据列表
 * @returns
 */
export const getRecycleList = (params = {}) => request.get({
  url: 'system/tag/recycle',
  params,
})

/**
 * 恢复标签管理数据
 * @returns
 */
export const recoverys = data => request.put({
  url: 'system/tag/recovery',
  data,
})

/**
 * 真实删除标签管理
 * @returns
 */
export const realDeletes = data => request.delete({
  url: 'system/tag/realDelete',
  data,
})
/**
 * 更改标签管理数据
 * @returns
 */
export const changeStatus = (data = {}) => request.put({
  url: 'system/tag/changeStatus',
  data,
})

/**
 * 标签管理导入
 * @returns
 */
export const importExcel = (data = {}) => request.post({
  url: 'system/tag/import',
  data,
})

/**
 * 标签管理下载模板
 * @returns
 */
export const downloadTemplate = () => request.post({
  url: 'system/tag/downloadTemplate',
  responseType: 'blob',
})

/**
 * 标签管理导出
 * @returns
 */
export const exportExcel = (params = {}) => request.post({
  url: 'system/tag/export',
  responseType: 'blob',
  params,
})

