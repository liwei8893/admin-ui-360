import { Message, Modal } from '@arco-design/web-vue'
import tool from '@/utils/tool'
import { initRequest } from '@/libs/request'

const _initRequest = async () => {
  const { VITE_APP_TOKEN_PREFIX, VITE_APP_BASE_URL } = import.meta.env
  await initRequest({
    apiUrl: `${VITE_APP_BASE_URL}/`,
    uploadUrl: VITE_APP_BASE_URL,
    getTokenFunction: () => {
      return tool.local.get(VITE_APP_TOKEN_PREFIX)
    },
    errorFunction: Message.error,
    errorModalFunction: Modal.error,
    errorLogFunction: (error) => {
      console.error(error)
    },
    timeoutFunction: () => {
      tool.local.clear()
      window.location.href = '/'
    },
    unauthorizedFunction: (msg?: string) => {
      tool.local.clear()
      window.location.href = '/'
      return msg || '用户没有权限（令牌、用户名、密码错误）!'
    },
    handleErrorFunction: (message, mode) => {
      if (mode === 'modal')
        Modal.error({ title: '错误提示', content: message ?? '未知错误!' })
      else if (mode === 'message')
        Message.error(message ?? '未知错误!')
    },
  })
}

// 为了解耦 `packages/*` 下面各模块，不再相互依赖
// 如果模块相互依赖严重，则需要对外提供解耦方式，由调用方去进行参数传递
// 各个模块需要提供 `bridge` 文件作为解耦方式
export const initPackages = async () => {
  await Promise.all([_initRequest()])
}
