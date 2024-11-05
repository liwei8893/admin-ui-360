import { request } from '@/libs/request'

export function getHistoryList(params = {}) {
  return request.get({
    url: 'course/history/index',
    params,
  })
}

export interface BatchChangeGradeParams {
  ids: number[]
  type: 1 | 2 | 0
  grade: number[]
}
export function batchChangeGrade(data: BatchChangeGradeParams) {
  return request.post({ url: 'course/history/batchChangeGrade', data })
}
