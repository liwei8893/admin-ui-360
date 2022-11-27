export type ErrorMessageMode = 'none' | 'modal' | 'message' | undefined

export interface RequestOptions {
  // 拼接请求参数到url
  joinParamsToUrl?: boolean
  // 格式请求参数时间
  formatDate?: boolean
  // 是否处理请求结果
  isTransformResponse?: boolean
  // 是否返回本机响应标头
  // 例如:当您需要获取响应标头时使用此属性
  isReturnNativeResponse?: boolean
  // 接口地址，如果不设置为空，则使用默认apiUrl
  apiUrl?: string | (() => string)
  // 错误消息提示类型
  errorMessageMode?: ErrorMessageMode
  // 是否添加时间戳
  joinTime?: boolean
  ignoreCancelToken?: boolean
  // 是否在报头中发送令牌
  withToken?: boolean
}

export interface RequestResult<T = any> {
  code: number
  success: boolean
  message: string
  data: T
}

// multipart/form-data: upload file
export interface RequestUploadFileOptions {
  // 其他参数
  data?: Record<string, any>
  // 文件参数接口字段名
  name?: string
  // file name
  file: File | Blob
  // file name
  filename?: string

  [key: string]: any
}
