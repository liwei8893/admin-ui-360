import { request } from '@/utils/request'

/**
 * 积分管理 API
 */

export default {

  /**
   * 获取积分管理分页列表
   * @returns {Promise<BasicFetchResult<ShopItem>>} 返回分页数据列表，包含积分管理数据项
   */
  getList(params = {}) {
    return request({
      url: 'score/shop/index',
      method: 'get',
      params,
    })
  },

  /**
   * 添加积分管理
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的积分管理数据ID
   */
  save(data = {}) {
    return request({
      url: 'score/shop/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新积分管理数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `score/shop/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 读取积分管理
   * @returns {Promise<ResOptions<ShopItem>>} 返回指定的积分管理数据
   */
  read(data = {}) {
    return request({
      url: 'score/shop/read',
      method: 'get',
      data,
    })
  },

  /**
   * 删除积分管理
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'score/shop/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 从回收站获取积分管理数据列表
   * @returns {Promise<ResOptions<ShopItem[]>>} 返回回收站中的积分管理数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'score/shop/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 恢复积分管理数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'score/shop/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除积分管理
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'score/shop/realDelete',
      method: 'delete',
      data,
    })
  },

}
