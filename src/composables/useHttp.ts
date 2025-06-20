import type { Arg } from 'alova'
import { Message } from '@arco-design/web-vue'
import { useThrottleFn } from '@vueuse/core'
import { createAlova } from 'alova'
import fetchAdapter from 'alova/fetch'
import VueHook from 'alova/vue'
import { cloneDeep, isObject } from 'lodash-es'
import { toRaw } from 'vue'
import { ContentTypeEnum } from '@/enums/httpEnum.ts'
import tool from '@/utils/tool.ts'

export interface ResOptions<T = any> {
  data: T
  code: number
  message: string
  success: boolean
}
function showErr(text: string) {
  Message.error(text)
}

const errThrottledFn = useThrottleFn(async () => {
  showErr('登录状态已过期，需要重新登录')
  tool.local.clear()
  window.location.href = '/'
}, 500)

async function handleError(json: ResOptions) {
  if (!json) {
    showErr('请求超时，服务器无响应！')
    return
  }
  const handleMap: { [key: number]: () => void } = {
    404: () => showErr('服务器资源不存在'),
    500: () => showErr('服务器内部错误'),
    403: () => showErr('没有权限访问该资源'),
    401: () => {
      errThrottledFn()
    },
  }
  if (handleMap[json.code])
    handleMap[json.code]()
  else
    showErr(json.message ?? '未知错误！')
}
function filterNonNull(obj: Arg) {
  return Object.fromEntries(Object.entries(obj).filter(([_, v]) => {
    return v !== undefined && v !== null && v !== ''
  }))
}
function paramsSerializer(params: Arg) {
  const query = filterNonNull(cloneDeep(params))

  Object.entries(query).forEach(([key, val]) => {
    if (typeof val === 'object' && Array.isArray(val) && val !== null) {
      toRaw(val).forEach((v: any, idx) => {
        query[`${key}[${idx}]`] = v
      })
      delete query[key]
    }
  })
  return query
}

export const useHttp = createAlova({
  baseURL: import.meta.env.VITE_APP_BASE_URL,
  statesHook: VueHook,
  requestAdapter: fetchAdapter(),
  cacheFor: null,
  beforeRequest: (method) => {
    method.config.headers['Content-Type'] = ContentTypeEnum.JSON
    if (method.data && isObject(method.data)) {
      method.data = filterNonNull(method.data)
    }
    // 处理params,params不为string才处理
    if (typeof method.config.params !== 'string') {
      method.config.params = paramsSerializer(method.config.params)
    }
    const token = tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)
    if (token)
      method.config.headers.Authorization = `Bearer ${token}`
  },
  responded: async (res) => {
    if (res.headers.has('content-disposition')) {
      return res
    }
    const json = await res.json() as ResOptions
    if (!json.success || json.code !== 200) {
      await handleError(json)
      return Promise.reject(json)
    }
    return Promise.resolve(json)
  },
})
