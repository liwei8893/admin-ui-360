import type { AppRouteRecordRaw } from '@/router/types'

export interface VipType {
  user_id: number
  id: number
  vipType: number
  vipName: string
  endDate: string
  course_end_time: string
}

export interface UserInfoType {
  id: number
  user_name: string
  real_name: string
  user_nickname: string
  user_email: string
  id_card: string
  mobile: string
  status: string
  sex: string
  last_login_ip: string
  last_login_time: number
  birthday: string
  signature: string
  avatar: string
  avatar_frame: null
  created_at: string
  updated_at: string
  is_buy: string
  qq_openid: string
  integral: number
  grade_id: string
  province_id: number
  city_id: number
  area_id: number
  user_type: string
  dis_id: number
  identity_card: string
  bank_user_name: string
  user_from: number
  extension_from_user_id: number
  qq: number
  is_teacher: number
  is_assistant: number
  is_student: number
  attribute_grade_id: number
  edit_username: number
  t_type: number
  sale_platform: string
  headmaster: null
  is_headmaster: null
  parent_name: null
  parent_wx: null
  teacher_wx: null
  address: null
  remark: string
  yw: null
  sx: null
  yy: null
  wl: null
  hx: null
  ls: null
  dl: null
  sw: null
  zz: null
  platform: string
  is_show: number
  old_platform: string
  is_adviser: number
  order_updated_at: string
  experience: number
  created_name: string
  created_id: number
  is_playback_type: number
  contact_time: null
  user_property: null
  days: number
  score: number
  is_remind: number
  first_month: number
  tag: null
  market_id: number
  remark_case: null
  is_student_type: number
  vip_type: VipType
}

export interface AdminLoginInfoResult {
  user: AdminInfo
  roles: string[]
  routers: AppRouteRecordRaw[]
  codes: string[]
  menus: any
}

export interface AdminInfo {
  id: number
  username: string
  user_type: string
  nickname: string
  phone: string
  email: string
  avatar?: any
  signed: string
  dashboard: string
  dept_id: number
  status: number
  login_ip: string
  login_time: string
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  remark?: any
  backend_setting?: Partial<BackendSetting>
}

export interface BackendSetting {
  mode: 'dark' | 'light'
  tag: boolean
  menuCollapse: boolean
  menuWidth: number
  layout: string
  skin: string
  language: string
  animation: string
  color: string
  fontSize: number
}
