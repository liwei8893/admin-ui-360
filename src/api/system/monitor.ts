import { request } from '@/utils/request'

/**
 * 系统监控 API
 */

export default {

  /**
   * 获取服务器信息
   * @returns {Promise<ResOptions>} 返回服务器监控信息
   */
  getServerInfo() {
    return request({
      url: 'system/server/monitor',
      method: 'get',
    })
  },

  /**
   * 获取在线用户列表
   * @param {object} params - 分页参数
   * @returns {Promise<BasicFetchResult<OnlineUserItem>>} 返回分页数据列表，包含在线用户数据项
   */
  getOnlineUserPageList(params = {}) {
    return request({
      url: 'system/onlineUser/index',
      method: 'get',
      params,
    })
  },

  /**
   * 强退用户 （踢下线）
   * @param {object} data - 强退用户数据
   * @returns {Promise<ResOptions>} 返回强退操作结果
   */
  kickUser(data = {}) {
    return request({
      url: 'system/onlineUser/kick',
      method: 'post',
      data,
    })
  },

  /**
   * 获取缓存信息
   * @returns {Promise<ResOptions>} 返回缓存监控信息
   */
  getCacheInfo() {
    return request({
      url: 'system/cache/monitor',
      method: 'get',
    })
  },

  /**
   * 查看key内容
   * @param {object} data - 缓存键数据
   * @returns {Promise<ResOptions>} 返回缓存键对应的内容
   */
  view(data) {
    return request({
      url: 'system/cache/view',
      method: 'post',
      data,
    })
  },

  /**
   * 删除一个缓存
   * @param {object} data - 缓存键数据
   * @returns {Promise<ResOptions>} 返回删除缓存操作结果
   */
  deleteKey(data) {
    return request({
      url: 'system/cache/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 清空缓存
   * @returns {Promise<ResOptions>} 返回清空缓存操作结果
   */
  clear() {
    return request({
      url: 'system/cache/clear',
      method: 'delete',
    })
  },
}
