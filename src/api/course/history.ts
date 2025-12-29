import { request } from '@/libs/request'

/**
 * 课程学习历史 API
 */

/**
 * 获取课程学习历史分页列表
 * @param {object} params 查询参数
 * @returns {Promise<BasicFetchResult<CourseHistoryItem>>} 返回分页数据列表，包含课程学习历史数据项
 */
export function getHistoryList(params = {}) {
  return request.get({
    url: 'course/history/index',
    params,
  })
}

/**
 * 批量更改学习等级
 * @param {BatchChangeGradeParams} data - 批量更改等级的参数
 * @returns {Promise<ResOptions>} 返回批量更改等级操作结果
 */
export function batchChangeGrade(data: BatchChangeGradeParams) {
  return request.post({ url: 'course/history/batchChangeGrade', data })
}

/**
 * 批量更改等级参数类型定义
 */
export interface BatchChangeGradeParams {
  /** 要更改等级的记录ID数组 */
  ids: number[]
  /** 操作类型：1-升级，2-降级，0-重置 */
  type: 1 | 2 | 0
  /** 目标等级数组 */
  grade: number[]
}
