import type { BasicFetchResult } from '@/types/request.ts'

export interface UserTimeLineItem {
  id: number
  user_id: number
  created_by: number
  event: string
  event_detail: string
  created_at: string
}
export type UserTimeLineListParams = Partial<UserTimeLineItem> & {
  withAdmin: boolean
}
/**
 * 用户时间线记录表 API JS
 */

export function getList(params?: UserTimeLineListParams) {
  return useHttp.Get<ResOptions<UserTimeLineItem[]>>(`crm/userTimeline/list`, { params })
}

/**
 * 获取用户时间线记录表分页列表
 */
export function getPageList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<UserTimeLineItem>>>(`crm/userTimeline/index`, { params })
}

/**
 * 添加用户时间线记录表
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>(`crm/userTimeline/save`, data)
}

/**
 * 读取用户时间线记录表
 */
export function read(params = {}) {
  return useHttp.Get<ResOptions<UserTimeLineItem>>(`crm/userTimeline/read`, { params })
}
