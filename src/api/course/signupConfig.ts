import { request } from '@/utils/request'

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
   * @param {object} params 查询参数
   * @returns {Promise<BasicFetchResult<SignupConfigMode>>} 返回分页数据列表，包含报名配置数据项
   */
  getList(params = {}) {
    return request({
      url: 'course/signupConfig/index',
      method: 'get',
      params,
    })
  },

  /**
   * 添加课程报名配置表
   * @param {object} data 保存参数
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的报名配置数据ID
   */
  save(data = {}) {
    return request({
      url: 'course/signupConfig/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新课程报名配置表数据
   * @param {number} id 配置ID
   * @param {object} data 更新参数
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `course/signupConfig/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 读取课程报名配置表详情
   * @param {object} data 读取参数
   * @returns {Promise<ResOptions<SignupConfigMode>>} 返回指定的报名配置数据
   */
  read(data = {}) {
    return request({
      url: 'course/signupConfig/read',
      method: 'get',
      data,
    })
  },

  /**
   * 删除课程报名配置表
   * @param {object} data 删除参数
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'course/signupConfig/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 从回收站获取课程报名配置表数据列表
   * @param {object} params 查询参数
   * @returns {Promise<ResOptions<SignupConfigMode[]>>} 返回回收站中的报名配置数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'course/signupConfig/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 恢复课程报名配置表数据
   * @param {object} data 恢复参数
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'course/signupConfig/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除课程报名配置表（永久删除）
   * @param {object} data 删除参数
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'course/signupConfig/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更改课程报名配置表状态
   * @param {object} data 状态参数
   * @returns {Promise<ResOptions>} 返回状态更改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'course/signupConfig/changeStatus',
      method: 'put',
      data,
    })
  },

  /**
   * 修改课程报名配置表数值数据
   * @param {object} data 操作参数
   * @returns {Promise<ResOptions>} 返回数值操作结果
   */
  numberOperation(data = {}) {
    return request({
      url: 'course/signupConfig/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 导入课程报名配置表数据
   * @param {object} data 导入参数
   * @returns {Promise<ResOptions>} 返回导入操作结果
   */
  importExcel(data = {}) {
    return request({
      url: 'course/signupConfig/import',
      method: 'post',
      data,
    })
  },

  /**
   * 下载课程报名配置表导入模板
   * @returns {Promise<Blob>} 返回模板文件blob
   */
  downloadTemplate() {
    return request({
      url: 'course/signupConfig/downloadTemplate',
      method: 'post',
      responseType: 'blob',
    })
  },

  /**
   * 导出课程报名配置表数据
   * @param {object} params 导出参数
   * @returns {Promise<Blob>} 返回导出文件blob
   */
  exportExcel(params = {}) {
    return request({
      url: 'course/signupConfig/export',
      method: 'post',
      responseType: 'blob',
      params,
    })
  },
}
