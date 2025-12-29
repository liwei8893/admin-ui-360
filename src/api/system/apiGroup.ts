import { request } from '@/utils/request'

/**
 * 接口分组 API
 */

export default {

  /**
   * 获取接口分组分页列表
   * @returns {Promise<BasicFetchResult<ApiGroupItem>>} 返回分页数据列表，包含接口分组数据项
   */
  getList(params = {}) {
    return request({
      url: 'system/apiGroup/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取接口分组分页列表，无分页，下拉用
   * @returns {Promise<ResOptions<ApiGroupItem[]>>} 返回接口分组下拉列表
   */
  getSelectList(params = {}) {
    return request({
      url: 'system/apiGroup/list',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取接口分组数据列表
   * @returns {Promise<ResOptions<ApiGroupItem[]>>} 返回回收站中的接口分组数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'system/apiGroup/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加接口分组
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的接口分组数据ID
   */
  save(data = {}) {
    return request({
      url: 'system/apiGroup/save',
      method: 'post',
      data,
    })
  },

  /**
   * 读取接口分组
   * @returns {Promise<ResOptions<ApiGroupItem>>} 返回指定的接口分组数据
   */
  read(data = {}) {
    return request({
      url: 'system/apiGroup/read',
      method: 'post',
      data,
    })
  },

  /**
   * 删除接口分组
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/apiGroup/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复接口分组数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/apiGroup/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除接口分组
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/apiGroup/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新接口分组数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/apiGroup/update/${id}`,
      method: 'put',
      data,
    })
  },
}
