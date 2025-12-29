import { request } from '@/utils/request'

/**
 * 接口日志 API
 */

export default {

  /**
   * 获取接口日志分页列表
   * @returns {Promise<BasicFetchResult<ApiLogItem>>} 返回分页数据列表，包含接口日志数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/logs/getApiLogPageList',
      method: 'get',
      params,
    })
  },

  /**
   * 删除接口日志
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/logs/deleteApiLog',
      method: 'delete',
      data,
    })
  },
}
