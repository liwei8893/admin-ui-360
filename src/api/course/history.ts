import { request } from '@/libs/request'
export const getHistoryList = (params = {}) => request.get({
  url: 'course/history/index',
  params,
})

export interface BatchChangeGradeParams {
  ids: number[]
  type: 1 | 2 | 0
  grade: number[]
}
export const batchChangeGrade = (data: BatchChangeGradeParams) => {
  return request.post({ url: 'course/history/batchChangeGrade', data })
}
