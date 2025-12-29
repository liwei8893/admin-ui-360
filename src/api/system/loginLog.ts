import { request } from '@/utils/request'

/**
 * 登录日志 API
 */

export default {

  /**
   * 获取登录日志分页列表
   * @returns {Promise<BasicFetchResult<LoginLogItem>>} 返回分页数据列表，包含登录日志数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/logs/getLoginLogPageList',
      method: 'get',
      params,
    })
  },

  /**
   * 删除登录日志
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/logs/deleteLoginLog',
      method: 'delete',
      data,
    })
  },
}
