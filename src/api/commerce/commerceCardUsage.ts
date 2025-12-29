import { request } from '@/libs/request'

/**
 * 电商卡使用记录 API JS
 */

/**
 * 获取电商卡使用记录分页列表
 * @param {object} params - 查询参数
 * @returns {Promise} 返回分页数据
 */
export function getList(params = {}) {
  return request.get({
    url: 'commerce/cardUsage/index',
    params,
  })
}

/**
 * 读取电商卡使用记录
 * @param {object} data - 查询参数
 * @returns {Promise} 返回单条记录详情
 */
export function read(data = {}) {
  return request.get({
    url: 'commerce/cardUsage/read',
    data,
  })
}

/**
 * 电商卡使用记录导出
 * @param {object} params - 导出参数
 * @returns {Promise} 返回 Blob 数据
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'commerce/cardUsage/export',
    responseType: 'blob',
    params,
  })
}
