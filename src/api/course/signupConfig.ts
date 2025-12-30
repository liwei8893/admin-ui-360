import type { BasicFetchResult } from '@/types/request'

/**
 * 报名配置模式类型定义
 */
export interface SignupConfigMode {
  /** 配置ID */
  id: number
  /** 天数 */
  day: number
  /** 价格 */
  price: number
  /** 排序 */
  sort: number
  /** 标题 */
  title: string
  /** 备注 */
  remark?: any
  /** 真实年份 */
  real_year: string
  /** 可授权章节数 */
  chapter_count_auth: number
  /** 应用标识 */
  app: number
  /** 报名课程关联 */
  course_signup: Array<{
    id: number
    title: string
  }>
  /** 报名等级关联 */
  grade_signup: Array<{
    id: number
    title: string
    key: string
  }>
}

/**
 * 课程报名配置表 API
 */

export default {
  /**
   * 获取课程报名配置表分页列表
   */
  getList(params = {}) {
    return useHttp.Get<ResOptions<BasicFetchResult<SignupConfigMode>>>('course/signupConfig/index', { params })
  },

  /**
   * 添加课程报名配置表
   */
  save(data = {}) {
    return useHttp.Post<ResOptions>('course/signupConfig/save', data)
  },

  /**
   * 更新课程报名配置表数据
   */
  update(id, data = {}) {
    return useHttp.Put<ResOptions>(`course/signupConfig/update/${id}`, data)
  },

  /**
   * 读取课程报名配置表详情
   */
  read(data = {}) {
    return useHttp.Get<ResOptions<SignupConfigMode>>('course/signupConfig/read', data)
  },

  /**
   * 删除课程报名配置表
   */
  deletes(data) {
    return useHttp.Delete<ResOptions>('course/signupConfig/delete', data)
  },

  /**
   * 从回收站获取课程报名配置表数据列表
   */
  getRecycleList(params = {}) {
    return useHttp.Get<ResOptions<SignupConfigMode[]>>('course/signupConfig/recycle', { params })
  },

  /**
   * 恢复课程报名配置表数据
   */
  recoverys(data) {
    return useHttp.Put<ResOptions>('course/signupConfig/recovery', data)
  },

  /**
   * 真实删除课程报名配置表（永久删除）
   */
  realDeletes(data) {
    return useHttp.Delete<ResOptions>('course/signupConfig/realDelete', data)
  },

  /**
   * 更改课程报名配置表状态
   */
  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('course/signupConfig/changeStatus', data)
  },

  /**
   * 修改课程报名配置表数值数据
   */
  numberOperation(data = {}) {
    return useHttp.Put<ResOptions>('course/signupConfig/numberOperation', data)
  },

  /**
   * 导入课程报名配置表数据
   */
  importExcel(data = {}) {
    return useHttp.Post<ResOptions>('course/signupConfig/import', data)
  },
}
