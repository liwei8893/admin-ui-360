import type { AdminLoginInfoResult } from '@/types/users'
import { request } from '@/libs/request'

export interface LoginResultModel {
  token: string
}

export interface LoginParams {
  username: string
  password: string
}
/**
 * 登录
 * @param data
 */
function login(data?: LoginParams) {
  return request.post<LoginResultModel>({
    url: 'system/login',
    data,
  })
}

/**
 * 退出登录
 */
const logout = () => request.post({ url: 'system/logout' })

/**
 * 获取登录用户信息
 */
const getInfo = () => request.get<AdminLoginInfoResult>({ url: 'system/getInfo' })

export default {
  login,
  logout,
  getInfo,
}
