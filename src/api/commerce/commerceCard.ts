import { request } from '@/libs/request'

/**
 * 电商管理 API JS
 */

/**
 * 获取电商管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'commerce/card/index',
    params,
  })
}

/**
 * 添加电商管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'commerce/card/save',
    data,
  })
}
export function generateCard(data = {}) {
  return request.post<{ card_id: number }[]>({
    url: 'commerce/card/generateCard',
    data,
  })
}

/**
 * 更新电商管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `commerce/card/update/${id}`,
    data,
  })
}

/**
 * 读取电商管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'commerce/card/read',
    data,
  })
}

/**
 * 从回收站获取电商管理数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'commerce/card/recycle',
    params,
  })
}

/**
 * 恢复电商管理数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'commerce/card/recovery',
    data,
  })
}

/**
 * 真实删除电商管理
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'commerce/card/realDelete',
    data,
  })
}
/**
 * 电商管理导入
 * @returns
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'commerce/card/import',
    data,
  })
}

/**
 * 电商管理下载模板
 * @returns
 */
export function downloadTemplate() {
  return request.post({
    url: 'commerce/card/downloadTemplate',
    responseType: 'blob',
  })
}

/**
 * 电商管理导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'commerce/card/export',
    responseType: 'blob',
    params,
  })
}

/**
 * 将电商管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'commerce/card/delete',
    data,
  })
}
