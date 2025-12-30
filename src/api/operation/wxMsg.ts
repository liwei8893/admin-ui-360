import type { BasicFetchResult } from '@/types/request'

/**
 * 微信消息 API
 */

export interface OperationWxMsgItem {
  id: number
  user_id: number
  template_id: string
  data: string
  status: number
  send_time: string
  create_time: string
  update_time: string
}

/**
 * 获取微信消息分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<OperationWxMsgItem>>>('operation/wxMsg/index', { params })
}

/**
 * 添加微信消息
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('operation/wxMsg/save', data)
}

/**
 * 更新微信消息数据
 */
export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`operation/wxMsg/update/${id}`, data)
}

/**
 * 读取微信消息
 */
export function read(data = {}) {
  return useHttp.Post<ResOptions<OperationWxMsgItem>>('operation/wxMsg/read', data)
}

/**
 * 删除微信消息
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/wxMsg/delete', data)
}
