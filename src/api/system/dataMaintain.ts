import { request } from '@/utils/request'

/**
 * 数据维护 API
 */

export default {
  /**
   * 获取数据表分页列表
   * @returns {Promise<BasicFetchResult<DataMaintainItem>>} 返回分页数据列表，包含数据表数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/dataMaintain/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取表字段列表
   * @returns {Promise<ResOptions>} 返回指定表的字段列表
   */
  getDetailed(params = {}) {
    return request({
      url: 'system/dataMaintain/detailed',
      method: 'get',
      params,
    })
  },

  /**
   * 优化表
   * @returns {Promise<ResOptions>} 返回优化操作结果
   */
  optimize(data = {}) {
    return request({
      url: 'system/dataMaintain/optimize',
      method: 'post',
      data,
    })
  },

  /**
   * 清理表碎片
   * @returns {Promise<ResOptions>} 返回清理操作结果
   */
  fragment(data = {}) {
    return request({
      url: 'system/dataMaintain/fragment',
      method: 'post',
      data,
    })
  },
}
