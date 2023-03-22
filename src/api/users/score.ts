import { request } from '@/libs/request'

export interface UserScoreChangeParams {
  type: 1 | 0
  user_id: number
  score: number
  channel: string
}
export const change = (data: UserScoreChangeParams) => {
  return request.post({
    url: 'users/score/change',
    data,
  })
}
