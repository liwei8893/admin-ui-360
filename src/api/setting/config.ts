import { request } from '@/utils/request'

/**
 * 系统配置 API
 */

export default {

  /**
   * 获取配置列表
   * @returns {Promise<BasicFetchResult<ConfigItem>>} 返回分页数据列表，包含配置数据项
   */
  getConfigList(params) {
    return request({
      url: 'setting/config/index',
      method: 'get',
      params,
    })
  },

  /**
   * 清除缓存
   * @returns {Promise<ResOptions>} 返回清除缓存操作结果
   */
  clearCache(data = {}) {
    return request({
      url: 'setting/config/clearCache',
      method: 'post',
      data,
    })
  },

  /**
   * 删除配置
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  delete(data) {
    return request({
      url: 'setting/config/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 保存配置
   * @returns {Promise<ResOptions>} 返回保存操作结果
   */
  save(data = {}) {
    return request({
      url: 'setting/config/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新配置
   * @param key - 配置键
   * @param data - 配置数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(key = '', data = {}) {
    return request({
      url: 'setting/config/update',
      method: 'post',
      data,
    })
  },

  /**
   * 按 keys 更新配置
   * @param data - 配置数据
   * @returns {Promise<ResOptions>} 返回批量更新操作结果
   */
  updateByKeys(data) {
    return request({
      url: 'setting/config/updateByKeys',
      method: 'post',
      data,
    })
  },

  /**
   * 获取组列表
   * @returns {Promise<BasicFetchResult<ConfigGroupItem>>} 返回分页数据列表，包含配置组数据项
   */
  getConfigGroupList(params = {}) {
    return request({
      url: 'setting/configGroup/index',
      method: 'get',
      params,
    })
  },

  /**
   * 保存配置组
   * @returns {Promise<ResOptions>} 返回保存操作结果
   */
  saveConfigGroup(data = {}) {
    return request({
      url: 'setting/configGroup/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新配置组
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  updateConfigGroup(data = {}) {
    return request({
      url: 'setting/configGroup/update',
      method: 'post',
      data,
    })
  },

  /**
   * 删除配置组
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deleteConfigGroup(data = {}) {
    return request({
      url: 'setting/configGroup/delete',
      method: 'delete',
      data,
    })
  },
}
