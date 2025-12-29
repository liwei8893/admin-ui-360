import { request } from '@/utils/request'

/**
 * 应用管理 API
 */

export default {

  /**
   * 获取应用管理分页列表
   * @returns {Promise<BasicFetchResult<AppItem>>} 返回分页数据列表，包含应用管理数据项
   */
  getList(params = {}) {
    return request({
      url: 'system/app/index',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取应用管理数据列表
   * @returns {Promise<ResOptions<AppItem[]>>} 返回回收站中的应用管理数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'system/app/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加应用管理
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的应用管理数据ID
   */
  save(data = {}) {
    return request({
      url: 'system/app/save',
      method: 'post',
      data,
    })
  },

  /**
   * 读取应用管理
   * @returns {Promise<ResOptions<AppItem>>} 返回指定的应用管理数据
   */
  read(params = {}) {
    return request({
      url: 'system/app/read',
      method: 'post',
      data: params,
    })
  },

  /**
   * 删除应用管理
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/app/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复应用管理数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/app/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除应用管理
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/app/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新应用管理数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/app/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 获取appid
   * @returns {Promise<ResOptions>} 返回新生成的appid
   */
  getAppId() {
    return request({
      url: 'system/app/getAppId',
      method: 'get',
    })
  },

  /**
   * 获取app secret
   * @returns {Promise<ResOptions>} 返回新生成的app secret
   */
  getAppSecret() {
    return request({
      url: 'system/app/getAppSecret',
      method: 'get',
    })
  },

  /**
   * 绑定接口
   * @returns {Promise<ResOptions>} 返回绑定操作结果
   */
  bind(id, data = {}) {
    return request({
      url: `system/app/bind/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 获取已绑定接口
   * @returns {Promise<ResOptions>} 返回已绑定的接口列表
   */
  getBindApiList(params = {}) {
    return request({
      url: 'system/app/getApiList',
      method: 'get',
      params,
    })
  },

  /**
   * 更改应用状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/app/changeStatus',
      method: 'put',
      data,
    })
  },
}
