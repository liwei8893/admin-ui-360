import { request } from '@/utils/request'

/**
 * 错题表 API JS
 */

export default {
  /**
   * 获取错题表分页列表
   * @returns
   */
  getList(params = {}) {
    return request({
      url: 'question/history/index',
      method: 'get',
      params,
    })
  },

  /**
   * 读取错题表
   * @returns
   */
  read(data = {}) {
    return request({
      url: 'question/history/read',
      method: 'get',
      data,
    })
  },

  /**
   * 错题表导出
   * @returns
   */
  exportExcel(params = {}) {
    return request({
      url: 'question/history/export',
      method: 'post',
      responseType: 'blob',
      params,
    })
  },
}
