import type { BasicFetchResult } from '@/types/request'

export interface UserRemarkModel {
  id: number
  user_id: number
  type: number
  after_sale_type?: number
  remark: string
  has_completed: number
  created_by: number
  created_at: string
  updated_at: string
  admin_user: {
    id: number
    username: string
    nickname: string
    phone: string
  }
}

export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<UserRemarkModel>>>('users/userRemark/index', { params })
}

export function save(data = {}) {
  return useHttp.Post<ResOptions>('users/userRemark/save', data)
}

export function update(id, data = {}) {
  return useHttp.Put<ResOptions>(`users/userRemark/update/${id}`, data)
}

export function read(data = {}) {
  return useHttp.Get<ResOptions<UserRemarkModel>>('users/userRemark/read', { params: data })
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('users/userRemark/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<UserRemarkModel[]>>('users/userRemark/recycle', { params })
}

export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('users/userRemark/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('users/userRemark/realDelete', data)
}
