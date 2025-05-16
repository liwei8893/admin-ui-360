import type { UserDetailModel, UserWithDetail } from '@/api/crm/typing.ts'
import type { BasicFetchResult } from '@/types/request.ts'
import { useHttp } from '@/composables/useHttp'

export function index(params?: Record<string, any>) {
  return useHttp.Get<ResOptions<BasicFetchResult<Record<string, any>>>>('crm/user/index', { params })
}

export function detail(id: string | number) {
  return useHttp.Get<ResOptions<UserWithDetail>>(`crm/user/detail/${id}`)
}

export function systemUserIndex(params?: Record<string, any>) {
  return useHttp.Get<ResOptions<BasicFetchResult<Record<string, any>>>>('crm/user/systemUserIndex', { params })
}

export function batchDistro(data: { userIds: number[], adminId: number }) {
  return useHttp.Post<ResOptions>('crm/user/batchDistro', data)
}

export function saveDetail(data: UserDetailModel) {
  return useHttp.Post<ResOptions<UserDetailModel>>('crm/user/saveDetail', data)
}
