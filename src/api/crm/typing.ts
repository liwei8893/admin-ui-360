import type { UserInfoType } from '@/types/users.ts'

export type UserDetailKey = keyof UserDetailModel
export interface UserDetailModel {
  id?: number
  user_id?: number // 用户Id
  // 客户信息
  customer_name: string // 客户姓名
  customer_identity?: number // 客户身份
  customer_source?: number // 客户来源
  customer_level?: number // 客户级别
  phone1: string // 电话1
  phone2: string // 电话2
  media?: number // 媒体
  media_product?: number // 媒体产品
  address: string // 详细地址
  // 孩子信息
  name: string // 姓名
  excellent_subject?: number[] // 优学科
  poor_subject?: number[] // 差学科
  tags?: string[] // 标签
  birthday?: string // 生日
  gender?: number // 性别
  learning_attitude?: number // 学习态度
  age?: number // 年龄
  grade?: number // 年级
  is_serious?: number // 是否认真
  tutoring_class?: number // 辅导班
  private_tutor?: number // 家教
  personality?: number // 性格
  is_living_on_campus?: number // 是否住校
  no_call?: number // 禁止外呼
}

export interface UserWithDetail extends UserInfoType {
  user_detail?: UserDetailModel
}
