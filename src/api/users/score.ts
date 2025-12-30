export interface UserScoreChangeParams {
  type: 1 | 0
  user_id: number
  score: number
  channel: string
}

export function change(data: UserScoreChangeParams) {
  return useHttp.Post<ResOptions>('users/score/change', data)
}
