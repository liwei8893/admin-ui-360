import { request } from '@/utils/request'

/**
 * 用户听课记录 API
 */

export default {
  /**
   * 获取听课记录分页列表
   * @param {object} params 查询参数
   * @returns {Promise<ResOptions>} 返回听课记录分页列表
   */
  getList(params = {}) {
    return request({
      url: 'users/userCourseRecord/index',
      method: 'get',
      params,
    })
  },

  /**
   * 读取听课记录详情
   * @param {object} data 读取参数
   * @returns {Promise<ResOptions>} 返回听课记录详情
   */
  read(data = {}) {
    return request({
      url: 'users/userCourseRecord/read',
      method: 'get',
      data,
    })
  },

  /**
   * 导出听课记录
   * @param {object} params 导出参数
   * @returns {Promise<Response>} 返回导出文件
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
