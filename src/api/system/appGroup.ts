import { request } from '@/utils/request'

/**
 * 应用分组 API
 */

export default {

  /**
   * 获取应用分组分页列表
   * @returns {Promise<BasicFetchResult<AppGroupItem>>} 返回分页数据列表，包含应用分组数据项
   */
  getList(params = {}) {
    return request({
      url: 'system/appGroup/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取应用分组下拉列表
   * @returns {Promise<ResOptions<AppGroupItem[]>>} 返回应用分组下拉列表
   */
  getSelectList(params = {}) {
    return request({
      url: 'system/appGroup/list',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取应用分组数据列表
   * @returns {Promise<ResOptions<AppGroupItem[]>>} 返回回收站中的应用分组数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'system/appGroup/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加应用分组
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的应用分组数据ID
   */
  save(data = {}) {
    return request({
      url: 'system/appGroup/save',
      method: 'post',
      data,
    })
  },

  /**
   * 读取应用分组
   * @returns {Promise<ResOptions<AppGroupItem>>} 返回指定的应用分组数据
   */
  read(data = {}) {
    return request({
      url: 'system/appGroup/read',
      method: 'post',
      data,
    })
  },

  /**
   * 删除应用分组
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/appGroup/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复应用分组数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/appGroup/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除应用分组
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/appGroup/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新应用分组数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/appGroup/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 更改应用分组状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/appGroup/changeStatus',
      method: 'put',
      data,
    })
  },

}
