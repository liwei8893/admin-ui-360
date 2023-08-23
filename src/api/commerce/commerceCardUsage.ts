import { request } from '@/libs/request'

/**
 * 电商卡使用记录 API JS
 */

/**
 * 获取电商卡使用记录分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'commerce/cardUsage/index',
    params,
  })
}

/**
 * 读取电商卡使用记录
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'commerce/cardUsage/read',
    data,
  })
}

/**
 * 电商卡使用记录导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'commerce/cardUsage/export',
    responseType: 'blob',
    params,
  })
}
