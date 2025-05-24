import type { BasicFetchResult } from '@/types/request.ts'

export interface CallRecord {
  id: number
  caller: string
  callee: string
  task_id?: string
  status: number
  status_info?: string
  duration: number
  return_uuid: string
  record_url?: string
  create_time?: number
  api_date: number
  followup_type: number
  followup_content?: string
  next_followup_date?: string
}
export function call(data: { callee: string, user_id: number }) {
  return useHttp.Post<ResOptions<CallRecord>>('crm/callRecord/call', data)
}

/**
 * 获取话单记录分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<CallRecord[]>>>(`crm/callRecord/index`, { params })
}

/**
 * 添加话单记录
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>(`crm/callRecord/save`, data)
}

/**
 * 更新话单记录数据
 */
export function update(id: number, data: Partial<CallRecord>) {
  return useHttp.Put<ResOptions>(`crm/callRecord/update/${id}`, data)
}

/**
 * 读取话单记录
 */
export function read(data = {}) {
  return useHttp.Get<ResOptions<CallRecord>>(`crm/callRecord/read`, data)
}
