import { request } from '@/utils/request'

/**
 * 操作日志 API
 */

export default {

  /**
   * 获取操作日志分页列表
   * @returns {Promise<BasicFetchResult<OperLogItem>>} 返回分页数据列表，包含操作日志数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/logs/getOperLogPageList',
      method: 'get',
      params,
    })
  },

  /**
   * 删除操作日志
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/logs/deleteOperLog',
      method: 'delete',
      data,
    })
  },
}
