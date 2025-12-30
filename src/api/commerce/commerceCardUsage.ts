import type { BasicFetchResult } from '@/types/request'

/**
 * 电商卡使用记录 API JS
 */

/**
 * 获取电商卡使用记录分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('commerce/cardUsage/index', { params })
}

/**
 * 读取电商卡使用记录
 */
export function read(data = {}) {
  return useHttp.Get<ResOptions<Recordable>>('commerce/cardUsage/read', { params: data })
}
