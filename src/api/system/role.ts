import { request } from '@/utils/request'

/**
 * 角色管理 API
 */

export default {
  /**
   * 获取角色分页列表
   * @returns {Promise<BasicFetchResult<RoleItem>>} 返回分页数据列表，包含角色数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/role/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取角色列表
   * @returns {Promise<ResOptions<RoleItem[]>>} 返回角色列表
   */
  getList(params = {}) {
    return request({
      url: 'system/role/list',
      method: 'get',
      params,
    })
  },

  /**
   * 通过角色获取菜单
   * @param {number} id 角色ID
   * @returns {Promise<ResOptions>} 返回指定角色关联的菜单列表
   */
  getMenuByRole(id) {
    return request({
      url: `system/role/getMenuByRole/${id}`,
      method: 'get',
    })
  },

  /**
   * 通过角色获取部门
   * @param {number} id 角色ID
   * @returns {Promise<ResOptions>} 返回指定角色关联的部门列表
   */
  getDeptByRole(id) {
    return request({
      url: `system/role/getDeptByRole/${id}`,
      method: 'get',
    })
  },

  /**
   * 从回收站获取角色
   * @returns {Promise<BasicFetchResult<RoleItem>>} 返回分页数据列表，包含回收站中的角色数据项
   */
  getRecyclePageList(params = {}) {
    return request({
      url: 'system/role/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加角色
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的角色ID
   */
  save(data = {}) {
    return request({
      url: 'system/role/save',
      method: 'post',
      data,
    })
  },

  /**
   * 删除角色到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/role/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复角色数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/role/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除角色
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/role/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新角色数据
   * @param {number} id 角色ID
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `system/role/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 更新角色的菜单权限
   * @param {number} id 角色ID
   * @param {object} data 菜单权限数据
   * @returns {Promise<ResOptions>} 返回菜单权限更新操作结果
   */
  updateMenuPermission(id, data) {
    return request({
      url: `system/role/menuPermission/${id}`,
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
      url: 'system/role/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 更新角色的数据权限
   * @param {number} id 角色ID
   * @param {object} data 数据权限配置
   * @returns {Promise<ResOptions>} 返回数据权限更新操作结果
   */
  updateDataPermission(id, data) {
    return request({
      url: `system/role/dataPermission/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 更改角色状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(params = {}) {
    return request({
      url: 'system/role/changeStatus',
      method: 'put',
      data: params,
    })
  },

}
