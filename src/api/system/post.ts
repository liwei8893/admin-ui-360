import { request } from '@/utils/request'

/**
 * 岗位管理 API
 */

export default {
  /**
   * 获取岗位分页列表
   * @returns {Promise<BasicFetchResult<PostItem>>} 返回分页数据列表，包含岗位数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/post/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取岗位列表
   * @returns {Promise<ResOptions<PostItem[]>>} 返回岗位列表
   */
  getList(params = {}) {
    return request({
      url: 'system/post/list',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取岗位
   * @returns {Promise<BasicFetchResult<PostItem>>} 返回分页数据列表，包含回收站中的岗位数据项
   */
  getRecyclePageList(params = {}) {
    return request({
      url: 'system/post/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加岗位
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的岗位ID
   */
  save(params = {}) {
    return request({
      url: 'system/post/save',
      method: 'post',
      data: params,
    })
  },

  /**
   * 删除岗位到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/post/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复岗位数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/post/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除岗位
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/post/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新岗位数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/post/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 数字运算操作
   * @returns {Promise<ResOptions>} 返回运算操作结果
   */
  numberOperation(data = {}) {
    return request({
      url: 'system/post/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 更改岗位状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/post/changeStatus',
      method: 'put',
      data,
    })
  },

}
