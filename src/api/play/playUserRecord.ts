import { request } from '@/libs/request'

/**
 * 用户游戏记录 API JS
 */

/**
 * 获取用户游戏记录分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'play/userRecord/index',
    params,
  })
}

/**
 * 读取用户游戏记录
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'play/userRecord/read',
    data,
  })
}

/**
 * 用户游戏记录导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'play/userRecord/export',
    responseType: 'blob',
    params,
  })
}
