export interface UserCommTimeLineItem {
  id: number
  user_id: number
  comm_time: string
  content: string
  created_at: string
  updated_at: string
  user: {
    id: number
    user_name: string
    mobile: string
    admin?: {
      id: number
      nickname: string
    }
  }
}
export function getList(params?: Partial<UserCommTimeLineItem> | { comm_time?: string[] }) {
  return useHttp.Get<ResOptions<UserCommTimeLineItem[]>>('crm/userCommTimeline/list', {
    params,
  })
}
