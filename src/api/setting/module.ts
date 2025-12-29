import { request } from '@/utils/request'

/**
 * 模块管理 API
 */

export default {
  /**
   * 获取本地模块分页列表
   * @returns {Promise<BasicFetchResult<ModuleItem>>} 返回分页数据列表，包含模块数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'setting/module/index',
      method: 'get',
      params,
    })
  },

  /**
   * 创建新模块
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的模块数据ID
   */
  save(data = {}) {
    return request({
      url: 'setting/module/save',
      method: 'put',
      data,
    })
  },

  /**
   * 删除模块
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'setting/module/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 安装模块
   * @returns {Promise<ResOptions>} 返回安装操作结果
   */
  install(data) {
    return request({
      url: 'setting/module/install',
      method: 'put',
      data,
    })
  },

  /**
   * 启停用模块
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  modifyStatus(data = {}) {
    return request({
      url: 'setting/module/modifyStatus',
      method: 'post',
      data,
    })
  },
}
