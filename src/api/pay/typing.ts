export interface PayLinkCourse {
  id: number // 主键
  link_id: number // 链接id
  course_id: number // 课程id
  course_title: string // 课程名称
  price: number // 金额
  day: number // 报名天数
  real_year: number // 真实报名年数
  chapter_count_auth: number // 章节权限0不限制,其他数量表示可以观看前面多少节课
  created_at: string // 创建时间
  updated_at: string // 更新时间
  deleted_at?: string // 删除时间
}
export interface PayLink {
  id: number
  remark: string
  platform: string
  config_id: number
  auth_id: number
  price: number
  image?: string[]
  view_config?: ViewConfig
  created_at?: string
  updated_at?: string
  deleted_at?: string
}
export interface ViewConfig {
  countdown: number
  btnColor: string
  btnAlign: 'center' | 'right' | 'left'
  btnText: string
  showMobile: boolean
  showGrade: boolean
  grade: string[]
  showUserName: boolean
  showSmsCode: boolean
  showProtocol: boolean
}
