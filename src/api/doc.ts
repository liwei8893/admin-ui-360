/**
 * 登录接口文档
 * @param data
 */
export function login(data: any) {
  return useHttp.Post<ResOptions>('apiDoc/login', data)
}

/**
 * 获取app信息和接口列表
 * @param appId
 */
export function getAppAndInterfaceList(appId: number | null) {
  return useHttp.Get<ResOptions>(`apiDoc/getAppAndInterfaceList/${appId}`)
}

/**
 * 获取字段列表
 * @param apiId
 */
export function getColumnList(apiId: number | null) {
  return useHttp.Get<ResOptions>(`apiDoc/getColumnList/${apiId}`)
}
