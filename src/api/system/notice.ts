import { request } from '@/utils/request'

/**
 * 系统公告 API
 */

export default {

  /**
   * 获取系统公告分页列表
   * @returns {Promise<BasicFetchResult<NoticeItem>>} 返回分页数据列表，包含系统公告数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/notice/index',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取系统公告数据列表
   * @returns {Promise<BasicFetchResult<NoticeItem>>} 返回分页数据列表，包含回收站中的系统公告数据项
   */
  getRecyclePageList(params = {}) {
    return request({
      url: 'system/notice/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加系统公告
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的系统公告ID
   */
  save(params = {}) {
    return request({
      url: 'system/notice/save',
      method: 'post',
      data: params,
    })
  },

  /**
   * 读取系统公告
   * @returns {Promise<ResOptions<NoticeItem>>} 返回指定的系统公告数据
   */
  read(params = {}) {
    return request({
      url: 'system/notice/read',
      method: 'post',
      data: params,
    })
  },

  /**
   * 删除系统公告
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/notice/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复系统公告数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/notice/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除系统公告
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/notice/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新系统公告数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/notice/update/${id}`,
      method: 'put',
      data,
    })
  },

}
