/**
 * 用户地址信息 API JS
 */
import type { BasicFetchResult } from '@/types/request.ts'

export interface CrmUserAddressItem {
  id: number
  user_id: number
  consignee: string
  phone: string
  province: string
  city: string
  area: string
  detail_address: string
  postal_code: string
  is_default: number
  created_at: string
  updated_at: string
}
export function list(params?: Partial<CrmUserAddressItem>) {
  return useHttp.Get<ResOptions<CrmUserAddressItem[]>>(`crm/userAddress/list`, { params })
}

export function getList(params?: Partial<CrmUserAddressItem>) {
  return useHttp.Get<ResOptions<BasicFetchResult<CrmUserAddressItem>>>(`crm/userAddress/index`, { params })
}

/**
 * 添加用户地址信息
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>(`crm/userAddress/save`, data)
}

/**
 * 更新用户地址信息数据
 */
export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`crm/userAddress/update/${id}`, data)
}

/**
 * 读取用户地址信息
 */
export function read(params = {}) {
  return useHttp.Get<ResOptions<CrmUserAddressItem>>(`crm/userAddress/read`, { params })
}

/**
 * 将用户地址信息删除，有软删除则移动到回收站
 */
export function deletes(data) {
  return useHttp.Delete<ResOptions>(`crm/userAddress/delete`, data)
}
