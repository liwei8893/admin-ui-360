import { request } from '@/libs/request'

/**
 * 用户积分 API
 */

export interface UserScoreChangeParams {
  type: 1 | 0
  user_id: number
  score: number
  channel: string
}

/**
 * 更改用户积分
 * @param {UserScoreChangeParams} data 积分变更参数
 * @returns {Promise<ResOptions>} 返回变更结果
 */
export function change(data: UserScoreChangeParams) {
  return request.post({
    url: 'users/score/change',
    data,
  })
}
