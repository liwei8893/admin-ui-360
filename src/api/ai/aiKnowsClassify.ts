import type { BasicFetchResult } from '@/types/request'

/**
 * 知识分类 API
 */

/**
 * 获取知识分类分页列表
 */
export function getList(params: object = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('ai/knowsClassify/index', { params })
}

/**
 * 获取知识分类树形结构
 */
export function tree(params: object = {}) {
  return useHttp.Get<ResOptions<Recordable[]>>('ai/knowsClassify/tree', { params })
}

/**
 * 添加知识分类
 */
export function save(data: object = {}) {
  return useHttp.Post<ResOptions>('ai/knowsClassify/save', data)
}

/**
 * 更新知识分类数据
 */
export function update(id: number, data: object = {}) {
  return useHttp.Put<ResOptions>(`ai/knowsClassify/update/${id}`, data)
}

/**
 * 读取知识分类
 */
export function read(data: object = {}) {
  return useHttp.Get<ResOptions<Recordable>>('ai/knowsClassify/read', { params: data })
}

/**
 * 删除知识分类
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('ai/knowsClassify/delete', data)
}

/**
 * 更改知识分类状态
 */
export function changeStatus(data = {}) {
  return useHttp.Put<ResOptions>('ai/knowsClassify/changeStatus', data)
}
