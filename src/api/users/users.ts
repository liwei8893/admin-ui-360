import type { BasicFetchResult, BasicPageParams } from '@/types/request'
import type { UserInfoType } from '@/types/users'
import { request } from '@/libs/request'

export interface ChangeMobileParams {
  mobile: string
  userId: number
}

export function changeMobile(data: ChangeMobileParams) {
  return request.post({
    url: 'users/changeMobile',
    data,
  })
}

export function hasMobile(mobile: string) {
  return request.get({
    url: `users/hasMobile/${mobile}`,
  })
}

export interface BatchChangePlatformParams {
  platform: string
  mobiles: string[]
}
export function batchChangePlatform(data: BatchChangePlatformParams) {
  return request.post({
    url: 'users/batchChangePlatform',
    data,
  })
}

export interface GetListBasicParams {
  withVipType: boolean
}
export type GetListParams = BasicPageParams & GetListBasicParams
export type UserListResult = BasicFetchResult<UserInfoType[]>
export function getList(params?: GetListParams) {
  return request.get<UserListResult>({
    url: 'users/list/index',
    params,
  })
}
export function getPlatformUserList(params?: GetListParams) {
  return request.get<UserListResult>({
    url: 'users/list/platformUser',
    params,
  })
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
  return request.get({
    url: `users/list/read/${id}`,
  })
}
export function readByMobile(mobile) {
  return request.get({
    url: `users/list/readByMobile/${mobile}`,
  })
}

export function deletes(data) {
  return request.delete({
    url: 'users/list/delete',
    data,
  })
}

export function getRecycleList(params = {}) {
  return request.get({
    url: 'users/list/recycle',
    params,
  })
}
export function recoverys(data) {
  return request.put({
    url: 'users/list/recovery',
    data,
  })
}
export function realDeletes(data) {
  return request.delete({
    url: 'users/list/realDelete',
    data,
  })
}

export function changeStatus(data = {}) {
  return request.put({
    url: 'users/list/changeStatus',
    data,
  })
}

export function numberOperation(data = {}) {
  return request.put({
    url: 'users/list/numberOperation',
    data,
  })
}

export function importExcel(data = {}) {
  return request.post({
    url: 'users/list/import',
    data,
  })
}
export function downloadTemplate() {
  return request.post({
    url: 'users/list/downloadTemplate',
    responseType: 'blob',
  }, { isReturnNativeResponse: true })
}

export function exportExcel(params = {}) {
  return request.post({
    url: 'users/list/export',
    method: 'post',
    responseType: 'blob',
    params,
  }, { isReturnNativeResponse: true })
}

export function initUserPassword(id) {
  return request.put({
    url: `users/list/initUserPassword/${id}`,
  })
}

export function idListByMobiles(mobiles: string[]) {
  return useHttp.Get<ResOptions>('users/list/idListByMobiles', { params: { mobiles } })
}
