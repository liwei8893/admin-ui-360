/**
 * API 文档管理 API
 */

/**
 * 登录接口文档
 * @param {any} data 登录参数
 * @returns {Promise<ResOptions>} 返回登录结果
 */
export function login(data: any) {
  return useHttp.Post<ResOptions>('apiDoc/login', data)
}

/**
 * 获取应用信息和接口列表
 * @param {number | null} appId 应用ID
 * @returns {Promise<ResOptions>} 返回应用信息和接口列表
 */
export function getAppAndInterfaceList(appId: number | null) {
  return useHttp.Get<ResOptions>(`apiDoc/getAppAndInterfaceList/${appId}`)
}

/**
 * 获取字段列表
 * @param {number | null} apiId API接口ID
 * @returns {Promise<ResOptions>} 返回字段列表
 */
export function getColumnList(apiId: number | null) {
  return useHttp.Get<ResOptions>(`apiDoc/getColumnList/${apiId}`)
}
