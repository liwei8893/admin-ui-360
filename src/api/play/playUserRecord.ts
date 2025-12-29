import { request } from '@/libs/request'

/**
 * 用户游戏记录 API
 */

/**
 * 获取用户游戏记录分页列表
 * @returns {Promise<BasicFetchResult<PlayUserRecordItem>>} 返回分页数据列表，包含用户游戏记录数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'play/userRecord/index',
    params,
  })
}

/**
 * 读取用户游戏记录
 * @returns {Promise<ResOptions<PlayUserRecordItem>>} 返回指定的用户游戏记录数据
 */
export function read(data = {}) {
  return request.get({
    url: 'play/userRecord/read',
    data,
  })
}

/**
 * 用户游戏记录导出
 * @returns {Promise<Blob>} 返回导出的Excel文件blob
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'play/userRecord/export',
    responseType: 'blob',
    params,
  })
}
