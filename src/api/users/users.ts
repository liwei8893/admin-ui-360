import { request } from '@/libs/request'
import type { BasicFetchResult, BasicPageParams } from '@/types/request'
import type { UserInfoType } from '@/types/users'

export interface ChangeMobileParams {
  mobile: string
  userId: number
}
export const changeMobile = (data: ChangeMobileParams) => request.post({
  url: 'users/changeMobile',
  data,
})

export const hasMobile = (mobile: string) => request.get({
  url: `users/hasMobile/${mobile}`,
})

export interface BatchChangePlatformParams {
  platform: string
  mobiles: string[]
}
export const batchChangePlatform = (data: BatchChangePlatformParams) => request.post({
  url: 'users/batchChangePlatform',
  data,
})

export interface GetListBasicParams {
  withVipType: boolean
}
export type GetListParams = BasicPageParams & GetListBasicParams
export type UserListResult = BasicFetchResult<UserInfoType[]>
export const getList = (params?: GetListParams) => request.get<UserListResult>({
  url: 'users/list/index',
  params,
})
export const getPlatformUserList = (params?: GetListParams) => request.get<UserListResult>({
  url: 'users/list/platformUser',
  params,
})
export const save = (data = {}) => {
  return request.post({
    url: 'users/list/save',
    data,
  })
}
export const update = (id, data = {}) => {
  return request.put({
    url: `users/list/update/${id}`,
    data,
  })
}

export const read = (id) => {
  return request.get({
    url: `users/list/read/${id}`,
  })
}
export const readByMobile = (mobile) => {
  return request.get({
    url: `users/list/readByMobile/${mobile}`,
  })
}

export const deletes = (data) => {
  return request.delete({
    url: 'users/list/delete',
    data,
  })
}

export const getRecycleList = (params = {}) => {
  return request.get({
    url: 'users/list/recycle',
    params,
  })
}
export const recoverys = (data) => {
  return request.put({
    url: 'users/list/recovery',
    data,
  })
}
export const realDeletes = (data) => {
  return request.delete({
    url: 'users/list/realDelete',
    data,
  })
}

export const changeStatus = (data = {}) => {
  return request.put({
    url: 'users/list/changeStatus',
    data,
  })
}

export const numberOperation = (data = {}) => {
  return request.put({
    url: 'users/list/numberOperation',
    data,
  })
}

export const importExcel = (data = {}) => {
  return request.post({
    url: 'users/list/import',
    data,
  })
}
export const downloadTemplate = () => {
  return request.post({
    url: 'users/list/downloadTemplate',
    responseType: 'blob',
  }, { isReturnNativeResponse: true })
}

export const exportExcel = (params = {}) => {
  return request.post({
    url: 'users/list/export',
    method: 'post',
    responseType: 'blob',
    params,
  }, { isReturnNativeResponse: true })
}

export const initUserPassword = id => request.put({
  url: `users/list/initUserPassword/${id}`,
})
