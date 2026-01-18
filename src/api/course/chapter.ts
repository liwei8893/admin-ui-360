import type { BasicFetchResult } from '@/types/request'

/**
 * 课程大纲 API
 */

/**
 * 获取课时文件列表
 */
export function getPeriodsFile(params = {}): Promise<ResOptions> {
  return useHttp.Get<ResOptions>('course/chapter/getPeriodsFile', { params })
}

/**
 * 保存课时文件
 */
export function savePeriodsFile(data = {}): Promise<ResOptions> {
  return useHttp.Post<ResOptions>('course/chapter/savePeriodsFile', data)
}

/**
 * 获取课程大纲分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/chapter/index', { params })
}

/**
 * 获取课程大纲树形结构
 */
export function tree() {
  return useHttp.Get<ResOptions<Recordable[]>>('course/chapter/tree')
}

/**
 * 添加课程大纲
 */
export function save(data = {}): Promise<ResOptions> {
  return useHttp.Post<ResOptions>('course/chapter/save', data)
}

/**
 * 更新课程大纲数据
 */
export function update(id: any, data = {}): Promise<ResOptions> {
  return useHttp.Put<ResOptions>(`course/chapter/update/${id}`, data)
}

/**
 * 读取课程大纲详情
 */
export function read(id: number) {
  return useHttp.Get<ResOptions<Recordable>>(`course/chapter/read/${id}`)
}

/**
 * 删除课程大纲
 */
export function deletes(data) {
  return useHttp.Delete<ResOptions>('course/chapter/delete', data)
}
