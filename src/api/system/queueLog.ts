import { request } from '@/utils/request'

/**
 * 队列日志 API
 */

export default {

  /**
   * 获取队列日志分页列表
   * @returns {Promise<BasicFetchResult<QueueLogItem>>} 返回分页数据列表，包含队列日志数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/logs/getQueueLogPageList',
      method: 'get',
      params,
    })
  },

  /**
   * 删除队列日志
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/logs/deleteQueueLog',
      method: 'delete',
      data,
    })
  },
}
