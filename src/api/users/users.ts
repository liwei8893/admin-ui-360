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

export function batchSave(data: UserSaveParams[]) {
  return useHttp.Post<ResOptions>('users/list/batchSave', data)
}

export function update(id: number, data: UserSaveParams) {
  return useHttp.Put<ResOptions>(`users/list/update/${id}`, data)
}

export function read(id) {
  return useHttp.Get<ResOptions>(`users/list/read/${id}`)
}

export function readByMobile(mobile) {
  return useHttp.Get<ResOptions>(`users/list/readByMobile/${mobile}`)
}

export function deletes(data) {
  return useHttp.Delete('users/list/delete', data)
}

export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions>('users/list/recycle', { params })
}

export function recoverys(data) {
  return useHttp.Put<ResOptions>('users/list/recovery', data)
}

export function realDeletes(data) {
  return useHttp.Delete<ResOptions>('users/list/realDelete', data)
}

export function changeStatus(data = {}) {
  return useHttp.Put<ResOptions>('users/list/changeStatus', data)
}

export function numberOperation(data = {}) {
  return useHttp.Put<ResOptions>('users/list/numberOperation', data)
}

export function importExcel(data = {}) {
  return useHttp.Post<ResOptions>('users/list/import', data)
}

export function downloadTemplate() {
  return useHttp.Post('users/list/downloadTemplate')
}

export function initUserPassword(id) {
  return useHttp.Put<ResOptions>(`users/list/initUserPassword/${id}`)
}

export function idListByMobiles(mobiles: string[]) {
  return useHttp.Get<ResOptions>('users/list/idListByMobiles', { params: { mobiles } })
}
