import type { AdminLoginInfoResult } from '@/types/users'

export interface LoginResultModel {
  token: string
}

export interface LoginParams {
  username: string
  password: string
}

/**
 * 登录 API
 */

/**
 * 用户登录
 * @param {LoginParams} data 登录参数，包含用户名和密码
 * @returns {Promise<ResOptions<LoginResultModel>>} 返回登录结果，包含token
 */
export function login(data: LoginParams) {
  return useHttp.Post<ResOptions<LoginResultModel>>('system/login', data)
}

/**
 * 退出登录
 * @returns {Promise<ResOptions>} 返回退出登录结果
 */
export const logout = () => useHttp.Post<ResOptions>('system/logout')

/**
 * 获取登录用户信息
 * @returns {Promise<ResOptions<AdminLoginInfoResult>>} 返回当前登录用户信息
 */
export const getInfo = () => useHttp.Get<ResOptions<AdminLoginInfoResult>>('system/getInfo')
