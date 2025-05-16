export interface UserCommTimeLineItem {
  id: number
  user_id: number
  comm_time: string
  content: string
  created_at: string
  updated_at: string
}
export function getList(params?: Partial<UserCommTimeLineItem>) {
  return useHttp.Get<ResOptions<UserCommTimeLineItem[]>>('crm/userCommTimeline/list', {
    params,
  })
}
