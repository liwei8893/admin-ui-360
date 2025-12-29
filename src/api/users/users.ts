import type { BasicFetchResult, BasicPageParams } from '@/types/request'
import type { UserInfoType } from '@/types/users'
import { request } from '@/libs/request'

/**
 * 用户管理 API
 */

export interface ChangeMobileParams {
  mobile: string
  userId: number
}

/**
 * 更换手机号
 * @param {ChangeMobileParams} data 更换手机号参数
 * @returns {Promise<ResOptions>} 返回更换结果
 */
export function changeMobile(data: ChangeMobileParams) {
  return request.post({
    url: 'users/changeMobile',
    data,
  })
}

/**
 * 检查手机号是否存在
 * @param {string} mobile 手机号
 * @returns {Promise<ResOptions>} 返回检查结果
 */
export function hasMobile(mobile: string) {
  return request.get({
    url: `users/hasMobile/${mobile}`,
  })
}

export interface BatchChangePlatformParams {
  platform: string
  mobiles: string[]
}

/**
 * 批量更换平台
 * @param {BatchChangePlatformParams} data 批量更换平台参数
 * @returns {Promise<ResOptions>} 返回批量更换结果
 */
export function batchChangePlatform(data: BatchChangePlatformParams) {
  return request.post({
    url: 'users/batchChangePlatform',
    data,
  })
}

export interface GetListBasicParams {
  withVipType: boolean
}
export type GetListParams = BasicPageParams & GetListBasicParams
export type UserListResult = BasicFetchResult<UserInfoType[]>

/**
 * 获取用户列表
 * @param {GetListParams} params 查询参数
 * @returns {Promise<UserListResult>} 返回用户分页列表
 */
export function getList(params?: GetListParams) {
  return request.get<UserListResult>({
    url: 'users/list/index',
    params,
  })
}

/**
 * 获取平台用户列表
 * @param {GetListParams} params 查询参数
 * @returns {Promise<UserListResult>} 返回平台用户分页列表
 */
export function getPlatformUserList(params?: GetListParams) {
  return request.get<UserListResult>({
    url: 'users/list/platformUser',
    params,
  })
}

export interface UserSaveParams {
  id?: number
  mobile: string
  user_name: string
  platform: string
  grade_id: string
  user_type: string
  status: string
  remark: string
}

/**
 * 保存用户信息
 * @param {UserSaveParams} data 用户保存参数
 * @returns {Promise<ResOptions>} 返回保存结果
 */
export function save(data: UserSaveParams) {
  return useHttp.Post<ResOptions>('users/list/save', data)
}

/**
 * 批量保存用户信息
 * @param {UserSaveParams[]} data 用户保存参数数组
 * @returns {Promise<ResOptions>} 返回批量保存结果
 */
export function batchSave(data: UserSaveParams[]) {
  return useHttp.Post<ResOptions>('users/list/batchSave', data)
}

/**
 * 更新用户信息
 * @param {number} id 用户ID
 * @param {UserSaveParams} data 用户更新参数
 * @returns {Promise<ResOptions>} 返回更新结果
 */
export function update(id: number, data: UserSaveParams) {
  return useHttp.Put<ResOptions>(`users/list/update/${id}`, data)
}

/**
 * 获取用户详情
 * @param {number} id 用户ID
 * @returns {Promise<ResOptions>} 返回用户详情
 */
export function read(id) {
  return request.get({
    url: `users/list/read/${id}`,
  })
}

/**
 * 通过手机号获取用户详情
 * @param {string} mobile 手机号
 * @returns {Promise<ResOptions>} 返回用户详情
 */
export function readByMobile(mobile) {
  return request.get({
    url: `users/list/readByMobile/${mobile}`,
  })
}

/**
 * 删除用户
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回删除结果
 */
export function deletes(data) {
  return request.delete({
    url: 'users/list/delete',
    data,
  })
}

/**
 * 获取回收站用户列表
 * @param {object} params 查询参数
 * @returns {Promise<ResOptions>} 返回回收站用户列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'users/list/recycle',
    params,
  })
}

/**
 * 恢复用户
 * @param {object} data 恢复参数
 * @returns {Promise<ResOptions>} 返回恢复结果
 */
export function recoverys(data) {
  return request.put({
    url: 'users/list/recovery',
    data,
  })
}

/**
 * 彻底删除用户
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回彻底删除结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'users/list/realDelete',
    data,
  })
}

/**
 * 更改用户状态
 * @param {object} data 状态更改参数
 * @returns {Promise<ResOptions>} 返回状态更改结果
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'users/list/changeStatus',
    data,
  })
}

/**
 * 数字操作
 * @param {object} data 操作参数
 * @returns {Promise<ResOptions>} 返回操作结果
 */
export function numberOperation(data = {}) {
  return request.put({
    url: 'users/list/numberOperation',
    data,
  })
}

/**
 * 导入用户Excel
 * @param {object} data 导入数据
 * @returns {Promise<ResOptions>} 返回导入结果
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'users/list/import',
    data,
  })
}

/**
 * 下载用户导入模板
 * @returns {Promise<Response>} 返回模板文件
 */
export function downloadTemplate() {
  return request.post({
    url: 'users/list/downloadTemplate',
    responseType: 'blob',
  }, { isReturnNativeResponse: true })
}

/**
 * 导出用户Excel
 * @param {object} params 导出参数
 * @returns {Promise<Response>} 返回导出文件
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'users/list/export',
    method: 'post',
    responseType: 'blob',
    params,
  }, { isReturnNativeResponse: true })
}

/**
 * 初始化用户密码
 * @param {number} id 用户ID
 * @returns {Promise<ResOptions>} 返回初始化结果
 */
export function initUserPassword(id) {
  return request.put({
    url: `users/list/initUserPassword/${id}`,
  })
}

/**
 * 通过手机号列表获取用户ID列表
 * @param {string[]} mobiles 手机号列表
 * @returns {Promise<ResOptions>} 返回用户ID列表
 */
export function idListByMobiles(mobiles: string[]) {
  return useHttp.Get<ResOptions>('users/list/idListByMobiles', { params: { mobiles } })
}
