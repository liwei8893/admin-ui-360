import { request } from '@/libs/request'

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
export function call(data: { callee: string }) {
  return request.post<CallRecord>({
    url: 'crm/callRecord/call',
    data,
  })
}

/**
 * 获取话单记录分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'crm/callRecord/index',
    params,
  })
}

/**
 * 添加话单记录
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'crm/callRecord/save',
    data,
  })
}

/**
 * 更新话单记录数据
 * @returns
 */
export function update(id: number, data: Partial<CallRecord>) {
  return request.put({
    url: `crm/callRecord/update/${id}`,
    data,
  })
}

/**
 * 读取话单记录
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'crm/callRecord/read',
    data,
  })
}
