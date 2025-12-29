import type { BasicFetchResult } from '@/types/request.ts'
import { request } from '@/libs/request'

export interface UserRemarkModel {
  id: number
  user_id: number
  type: number
  after_sale_type?: number
  remark: string
  has_completed: number
  created_by: number
  created_at: string
  updated_at: string
  admin_user: {
    id: number
    username: string
    nickname: string
    phone: string
  }
}

/**
 * 用户备注 API
 */

/**
 * 获取用户备注分页列表
 * @param {object} params 查询参数
 * @returns {Promise<BasicFetchResult<UserRemarkModel>>} 返回用户备注分页列表
 */
export function getList(params = {}) {
  return request.get<BasicFetchResult<UserRemarkModel>>({
    url: 'users/userRemark/index',
    params,
  })
}

/**
 * 添加用户备注
 * @param {object} data 保存参数
 * @returns {Promise<ResOptions>} 返回保存结果
 */
export function save(data = {}) {
  return request.post({
    url: 'users/userRemark/save',
    data,
  })
}

/**
 * 更新用户备注数据
 * @param {number} id 备注ID
 * @param {object} data 更新参数
 * @returns {Promise<ResOptions>} 返回更新结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `users/userRemark/update/${id}`,
    data,
  })
}

/**
 * 读取用户备注详情
 * @param {object} data 读取参数
 * @returns {Promise<ResOptions>} 返回用户备注详情
 */
export function read(data = {}) {
  return request.get({
    url: 'users/userRemark/read',
    data,
  })
}

/**
 * 删除用户备注（软删除）
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回删除结果
 */
export function deletes(data) {
  return request.delete({
    url: 'users/userRemark/delete',
    data,
  })
}

/**
 * 从回收站获取用户备注数据列表
 * @param {object} params 查询参数
 * @returns {Promise<ResOptions>} 返回回收站备注列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'users/userRemark/recycle',
    params,
  })
}

/**
 * 恢复用户备注数据
 * @param {object} data 恢复参数
 * @returns {Promise<ResOptions>} 返回恢复结果
 */
export function recoverys(data) {
  return request.put({
    url: 'users/userRemark/recovery',
    data,
  })
}

/**
 * 真实删除用户备注（永久删除）
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回删除结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'users/userRemark/realDelete',
    data,
  })
}

/**
 * 用户备注导出
 * @param {object} params 导出参数
 * @returns {Promise<Response>} 返回导出文件
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'users/userRemark/export',
    responseType: 'blob',
    params,
  })
}
