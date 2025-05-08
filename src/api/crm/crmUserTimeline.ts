import { request } from '@/libs/request'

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
  return request.get<UserTimeLineItem[]>({
    url: 'crm/userTimeline/list',
    params,
  })
}

/**
 * 获取用户时间线记录表分页列表
 * @returns
 */
export function getPageList(params = {}) {
  return request.get({
    url: 'crm/userTimeline/index',
    params,
  })
}

/**
 * 添加用户时间线记录表
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'crm/userTimeline/save',
    data,
  })
}

/**
 * 读取用户时间线记录表
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'crm/userTimeline/read',
    data,
  })
}
