import type { BasicFetchResult, BasicPageParams } from '@/types/request'
import type { UserInfoType } from '@/types/users'

export interface ChangeMobileParams {
  mobile: string
  userId: number
}

export function changeMobile(data: ChangeMobileParams) {
  return useHttp.Post<ResOptions>('users/changeMobile', data)
}

export function hasMobile(mobile: string) {
  return useHttp.Get<ResOptions>(`users/hasMobile/${mobile}`)
}

export interface BatchChangePlatformParams {
  platform: string
  mobiles: string[]
}

export function batchChangePlatform(data: BatchChangePlatformParams) {
  return useHttp.Post<ResOptions>('users/batchChangePlatform', data)
}

export interface GetListBasicParams {
  withVipType: boolean
}
export type GetListParams = BasicPageParams & GetListBasicParams
export type UserListResult = BasicFetchResult<UserInfoType[]>

export function getList(params?: GetListParams) {
  return useHttp.Get<ResOptions<UserListResult>>('users/list/index', { params })
}

export function getPlatformUserList(params?: GetListParams) {
  return useHttp.Get<ResOptions<UserListResult>>('users/list/platformUser', { params })
}

export interface UserSaveParams {
  id?: number
  mobile: string
  user_name: string
  platform: string
  grade_id: string
  user_type: string
  status: string
  remark: string
}

export function save(data: UserSaveParams) {
  return useHttp.Post<ResOptions>('users/list/save', data)
}

export function read(id: number) {
  return useHttp.Get<ResOptions<UserInfoType>>(`users/list/read/${id}`)
}

export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('users/list/delete', data)
}

export function resetPassword(id: number) {
  return useHttp.Get<ResOptions>(`users/list/resetPassword/${id}`)
}

export function list(params = {}) {
  return useHttp.Get<ResOptions<UserInfoType[]>>('users/list/index', { params })
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<UserInfoType[]>>('users/list/recycle', { params })
}

export function recovery(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('users/list/recovery', data)
}

export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('users/list/realDelete', data)
}

export function getGradeList() {
  return useHttp.Get<ResOptions>('users/list/getGradeList')
}
