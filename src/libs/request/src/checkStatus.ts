import type { ErrorMessageMode } from './types'
import { context } from '../bridge'

export function checkStatus(
  status: number,
  msg: string,
  errorMessageMode: ErrorMessageMode = 'message',
): void {
  let errMessage = ''

  switch (status) {
    case 400:
      errMessage = `${msg}`
      break
      // 401: 未登录
      // 如果未登录，则跳转到登录页面，并携带当前页面的路径
      // 登录成功后返回当前界面。该步骤需要在登录页面进行操作。
    case 401:
      context.unauthorizedFunction?.(msg)
      break
    case 403:
      errMessage = '没有权限访问该资源'
      break
      // 404请求不存在
    case 404:
      errMessage = '服务器资源不存在'
      break
    case 405:
      errMessage = '未知错误！'
      break
    case 408:
      errMessage = '未知错误！'
      break
    case 500:
      errMessage = msg || '服务器内部错误'
      break
    case 501:
      errMessage = '未知错误！'
      break
    case 502:
      errMessage = '未知错误！'
      break
    case 503:
      errMessage = '未知错误！'
      break
    case 504:
      errMessage = '未知错误！'
      break
    case 505:
      errMessage = '未知错误！'
      break
    default:
  }

  if (errMessage)
    context.handleErrorFunction?.(errMessage, errorMessageMode)
}
