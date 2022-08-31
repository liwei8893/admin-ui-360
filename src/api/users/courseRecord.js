import { request } from '@/utils/request.js'

/**
 * 听课记录 API JS
 */

export default {
  /**
   * 获取听课记录分页列表
   * @returns
   */
  getList(params = {}) {
    return request({
      url: 'users/userCourseRecord/index',
      method: 'get',
      params,
    })
  },

  /**
   * 读取听课记录
   * @returns
   */
  read(data = {}) {
    return request({
      url: 'users/userCourseRecord/read',
      method: 'get',
      data,
    })
  },

  /**
   * 听课记录导出
   * @returns
   */
  exportExcel(params = {}) {
    return request({
      url: 'users/userCourseRecord/export',
      method: 'post',
      responseType: 'blob',
      params,
    })
  },
}
