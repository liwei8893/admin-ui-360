import type { BasicFetchResult } from '@/types/request.ts'

/**
 * 章节文件 API
 */

/**
 * 获取章节文件分页列表
 * @param {Recordable} params 查询参数
 * @returns {Promise<BasicFetchResult<Recordable>>} 返回分页数据列表，包含章节文件数据项
 */
export function getList(params?: Recordable) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('course/periodsFile/index', { params })
}

/**
 * 添加章节文件
 * @param {Recordable} data 保存参数
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的章节文件数据ID
 */
export function save(data: Recordable) {
  return useHttp.Post<ResOptions>('course/periodsFile/save', data)
}

/**
 * 更新章节文件数据
 * @param {number} id 文件ID
 * @param {Recordable} data 更新参数
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id: number, data?: Recordable) {
  return useHttp.Put<ResOptions>(`course/periodsFile/update/${id}`, data)
}

/**
 * 读取章节文件详情
 * @param {number} id 文件ID
 * @returns {Promise<ResOptions>} 返回指定的章节文件数据
 */
export function read(id: number) {
  return useHttp.Get<ResOptions>(`course/periodsFile/read/${id}`)
}

/**
 * 删除章节文件
 * @param {object} data 删除参数
 * @param {number[]} data.ids 要删除的章节文件ID列表
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data: { ids: number[] }): Promise<ResOptions> {
  return useHttp.Delete<ResOptions>('course/periodsFile/delete', data)
}
