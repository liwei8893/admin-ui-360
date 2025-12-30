/**
 * API 文档管理 API
 */

/**
 * 登录接口文档
 */
export function login(data: any) {
  return useHttp.Post<ResOptions>('apiDoc/login', data)
}

/**
 * 获取应用信息和接口列表
 */
export function getAppAndInterfaceList(appId: number | null) {
  return useHttp.Get<ResOptions>(`apiDoc/getAppAndInterfaceList/${appId}`)
}

/**
 * 获取字段列表
 */
export function getColumnList(apiId: number | null) {
  return useHttp.Get<ResOptions>(`apiDoc/getColumnList/${apiId}`)
}
