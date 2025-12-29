import { request } from '@/utils/request'

/**
 * 附件管理 API
 */

export default {

  /**
   * 获取文件分页列表
   * @returns {Promise<BasicFetchResult<AttachmentItem>>} 返回分页数据列表，包含附件数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/attachment/index',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取文件
   * @returns {Promise<BasicFetchResult<AttachmentItem>>} 返回分页数据列表，包含回收站中的附件数据项
   */
  getRecyclePageList(params = {}) {
    return request({
      url: 'system/attachment/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 删除附件到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/attachment/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复附件数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/attachment/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除附件
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/attachment/realDelete',
      method: 'delete',
      data,
    })
  },
}
