import { request } from '@/utils/request'

/**
 * 菜单管理 API
 */

export default {
  /**
   * 获取菜单树
   * @returns {Promise<ResOptions<MenuItem[]>>} 返回菜单树形结构列表
   */
  getList(params = {}) {
    return request({
      url: 'system/menu/index',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取菜单树
   * @returns {Promise<ResOptions<MenuItem[]>>} 返回回收站中的菜单树形结构列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'system/menu/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 获取菜单选择树
   * @returns {Promise<ResOptions<MenuItem[]>>} 返回菜单选择树形结构
   */
  tree(params = {}) {
    return request({
      url: 'system/menu/tree',
      method: 'get',
      params,
    })
  },

  /**
   * 添加菜单
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的菜单ID
   */
  save(params = {}) {
    return request({
      url: 'system/menu/save',
      method: 'post',
      data: params,
    })
  },

  /**
   * 删除菜单到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/menu/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复菜单数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/menu/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除菜单
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/menu/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新菜单数据
   * @param {number} id 菜单ID
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/menu/update/${id}`,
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
      url: 'system/menu/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 更改菜单状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/menu/changeStatus',
      method: 'put',
      data,
    })
  },
}
