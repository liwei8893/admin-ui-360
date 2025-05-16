import type { BasicFetchResult } from '@/types/request.ts'

export interface CrmStudyRecordItem {
  id: number
  user_id: number
  name: string
  phone: string
  tutor_teacher: string
  sales_teacher: string
  main_teacher: string
  grade: string
  course_name: string
  lesson_name: string
  enter_class_time: string
  leave_class_time: string
  live_duration: string
  interaction_count: number
}

/**
 * 学习记录 API JS
 */

/**
 * 获取学习记录分页列表
 */
export function getList(params?: Recordable) {
  return useHttp.Get<ResOptions<BasicFetchResult<CrmStudyRecordItem>>>('crm/studyRecord/index', { params })
}

export function list(params?: Recordable) {
  return useHttp.Get<ResOptions<CrmStudyRecordItem[]>>('crm/studyRecord/list', { params })
}

/**
 * 添加学习记录
 */
export function save(data: Recordable) {
  return useHttp.Post('crm/studyRecord/save', data)
}

// 批量新增
export function batchSave(data: Recordable) {
  return useHttp.Post('crm/studyRecord/batchSave', data)
}

/**
 * 学习记录导入
 */
export function importExcel(data?: Recordable) {
  return useHttp.Post('crm/studyRecord/import', data)
}

/**
 * 学习记录下载模板
 */
export function downloadTemplate() {
  return useHttp.Post('crm/studyRecord/downloadTemplate')
}

/**
 * 更新学习记录数据
 */
export function update(id: number, data?: Recordable) {
  return useHttp.Put<ResOptions>(`crm/studyRecord/update/${id}`, data)
}

/**
 * 读取学习记录
 */
export function read(id: number) {
  return useHttp.Get<ResOptions>(`crm/studyRecord/read/${id}`)
}

/**
 * 将学习记录删除，有软删除则移动到回收站
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('crm/studyRecord/delete', data)
}

/**
 * 学习记录导出
 */
export function exportExcel(data?: Recordable) {
  return useHttp.Post<ResOptions>('crm/studyRecord/export', data)
}
