import { request } from '@/utils/request'

/**
 * 接口管理 API
 */

export default {

  /**
   * 获取接口管理分页列表
   * @returns {Promise<BasicFetchResult<ApiItem>>} 返回分页数据列表，包含接口管理数据项
   */
  getList(params = {}) {
    return request({
      url: 'system/api/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取模块列表
   * @returns {Promise<ResOptions>} 返回系统模块列表
   */
  getModuleList() {
    return request({
      url: 'system/api/getModuleList',
      method: 'get',
    })
  },

  /**
   * 从回收站获取接口管理数据列表
   * @returns {Promise<ResOptions<ApiItem[]>>} 返回回收站中的接口管理数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'system/api/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加接口管理
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的接口管理数据ID
   */
  save(data = {}) {
    return request({
      url: 'system/api/save',
      method: 'post',
      data,
    })
  },

  /**
   * 读取接口管理
   * @returns {Promise<ResOptions<ApiItem>>} 返回指定的接口管理数据
   */
  read(data = {}) {
    return request({
      url: 'system/api/read',
      method: 'post',
      data,
    })
  },

  /**
   * 删除接口管理
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/api/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复接口管理数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/api/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除接口管理
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/api/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新接口管理数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/api/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 更改接口状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/api/changeStatus',
      method: 'put',
      data,
    })
  },

}
