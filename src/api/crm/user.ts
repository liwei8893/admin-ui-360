import type { UserDetailModel, UserWithDetail } from '@/api/crm/typing.ts'
import { request } from '@/libs/request'

export function index(params = {}) {
  return request.get({
    url: 'crm/user/index',
    params,
  })
}
export function detail(id: string | number) {
  return request.get<UserWithDetail>({
    url: `crm/user/detail/${id}`,
  })
}
export function systemUserIndex(params = {}) {
  return request.get({
    url: 'crm/user/systemUserIndex',
    params,
  })
}
export function batchDistro(data: { userIds: number[], adminId: number }) {
  return request.post({
    url: 'crm/user/batchDistro',
    data,
  })
}
export function saveDetail(data = {}) {
  return request.post<UserDetailModel>({
    url: 'crm/user/saveDetail',
    data,
  })
}
