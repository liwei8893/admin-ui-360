import type { UserDetailModel, UserWithDetail } from '@/api/cms/typing.ts'
import { request } from '@/libs/request'

export function index(params = {}) {
  return request.get({
    url: 'cms/user/index',
    params,
  })
}
export function detail(id) {
  return request.get<UserWithDetail>({
    url: `cms/user/detail/${id}`,
  })
}
export function systemUserIndex(params = {}) {
  return request.get({
    url: 'cms/user/systemUserIndex',
    params,
  })
}
export function batchDistro(data: { userIds: number[], adminId: number }) {
  return request.post({
    url: 'cms/user/batchDistro',
    data,
  })
}
export function saveDetail(data = {}) {
  return request.post<UserDetailModel>({
    url: 'cms/user/saveDetail',
    data,
  })
}
