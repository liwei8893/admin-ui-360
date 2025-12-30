import type { BasicFetchResult } from '@/types/request'

/**
 * 课程学习历史 API
 */

/**
 * 获取课程学习历史分页列表
 */
export function getHistoryList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/history/index', { params })
}

/**
 * 批量更改学习等级
 */
export function batchChangeGrade(data: BatchChangeGradeParams) {
  return useHttp.Post<ResOptions>('course/history/batchChangeGrade', data)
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
