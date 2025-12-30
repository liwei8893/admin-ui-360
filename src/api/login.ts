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
 */
export function login(data: LoginParams) {
  return useHttp.Post<ResOptions<LoginResultModel>>('system/login', data)
}

/**
 * 退出登录
 */
export const logout = () => useHttp.Post<ResOptions>('system/logout')

/**
 * 获取登录用户信息
 */
export const getInfo = () => useHttp.Get<ResOptions<AdminLoginInfoResult>>('system/getInfo')
