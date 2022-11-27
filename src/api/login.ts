import { request } from '@/libs/request'
import type { AdminLoginInfoResult } from '@/types/users'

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
const login = (data?: LoginParams) => request.post<LoginResultModel>({
  url: 'system/login',
  data,
})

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
