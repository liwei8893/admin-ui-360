import { request } from '@/utils/request'

/**
 * 用户管理 API
 */

export default {
  /**
   * 获取用户分页列表
   * @returns {Promise<BasicFetchResult<UserItem>>} 返回分页数据列表，包含用户数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/user/index',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取用户分页列表
   * @returns {Promise<BasicFetchResult<UserItem>>} 返回分页数据列表，包含回收站中的用户数据项
   */
  getRecyclePageList(params = {}) {
    return request({
      url: 'system/user/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 读取一个用户
   * @param {number} id 用户ID
   * @returns {Promise<ResOptions<UserItem>>} 返回指定的用户数据
   */
  read(id) {
    return request({
      url: `system/user/read/${id}`,
      method: 'get',
    })
  },

  /**
   * 添加用户
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的用户ID
   */
  save(params = {}) {
    return request({
      url: 'system/user/save',
      method: 'post',
      data: params,
    })
  },

  /**
   * 删除用户到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/user/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复用户数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/user/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除用户
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/user/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新用户数据
   * @param {number} id 用户ID
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/user/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 更改用户状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/user/changeStatus',
      method: 'put',
      data,
    })
  },

  /**
   * 清除用户缓存
   * @returns {Promise<ResOptions>} 返回清除缓存操作结果
   */
  clearCache(params = {}) {
    return request({
      url: 'system/user/clearCache',
      method: 'post',
      data: params,
    })
  },

  /**
   * 设置用户首页
   * @returns {Promise<ResOptions>} 返回设置操作结果
   */
  setHomePage(data = {}) {
    return request({
      url: 'system/user/setHomePage',
      method: 'post',
      data,
    })
  },

  /**
   * 初始化用户密码
   * @returns {Promise<ResOptions>} 返回初始化密码操作结果
   */
  initUserPassword(data) {
    return request({
      url: 'system/user/initUserPassword',
      method: 'put',
      data,
    })
  },

  /**
   * 用户更新个人资料
   * @returns {Promise<ResOptions>} 返回更新个人资料操作结果
   */
  updateInfo(data = {}) {
    return request({
      url: 'system/user/updateInfo',
      method: 'post',
      data,
    })
  },

  /**
   * 用户修改密码
   * @returns {Promise<ResOptions>} 返回修改密码操作结果
   */
  modifyPassword(data = {}) {
    return request({
      url: 'system/user/modifyPassword',
      method: 'post',
      data,
    })
  },
}
