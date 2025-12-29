import { request } from '@/utils/request'

/**
 * 部门管理 API
 */

export default {
  /**
   * 获取部门树
   * @returns {Promise<ResOptions<DeptItem[]>>} 返回部门树形结构列表
   */
  getList(params = {}) {
    return request({
      url: 'system/dept/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取部门领导列表
   * @returns {Promise<ResOptions>} 返回部门领导列表
   */
  getLeaderList(params = {}) {
    return request({
      url: 'system/dept/getLeaderList',
      method: 'get',
      params,
    })
  },

  /**
   * 新增部门领导
   * @returns {Promise<ResOptions>} 返回创建结果
   */
  addLeader(data = {}) {
    return request({
      url: 'system/dept/addLeader',
      method: 'post',
      data,
    })
  },

  /**
   * 删除部门领导
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  delLeader(data = {}) {
    return request({
      url: 'system/dept/delLeader',
      method: 'delete',
      data,
    })
  },

  /**
   * 从回收站获取部门树
   * @returns {Promise<ResOptions<DeptItem[]>>} 返回回收站中的部门树形结构列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'system/dept/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 获取部门选择树
   * @returns {Promise<ResOptions<DeptItem[]>>} 返回部门选择树形结构
   */
  tree() {
    return request({
      url: 'system/dept/tree',
      method: 'get',
    })
  },

  /**
   * 添加部门
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的部门数据ID
   */
  save(params = {}) {
    return request({
      url: 'system/dept/save',
      method: 'post',
      data: params,
    })
  },

  /**
   * 删除部门到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/dept/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复部门数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/dept/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除部门
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'system/dept/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新部门数据
   * @param {number} id 部门ID
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, params = {}) {
    return request({
      url: `system/dept/update/${id}`,
      method: 'put',
      data: params,
    })
  },

  /**
   * 数字运算操作
   * @returns {Promise<ResOptions>} 返回运算操作结果
   */
  numberOperation(data = {}) {
    return request({
      url: 'system/dept/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 更改部门状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/dept/changeStatus',
      method: 'put',
      data,
    })
  },
}
