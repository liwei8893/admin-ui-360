import type { DictModel } from '@/store/modules/dict'
import type { BasicFetchResult } from '@/types/request'

/**
 * 资讯分类 API
 */

export interface OperationInformationTypeItem {
  id: number
  name: string
  sort: number
  status: number
  create_time: string
  update_time: string
}

/**
 * 获取资讯分类字典数据
 */
export function getDict() {
  return useHttp.Get<ResOptions<DictModel[]>>('operation/informationType/getDict')
}

/**
 * 获取资讯分类分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<OperationInformationTypeItem>>>('operation/informationType/index', { params })
}

/**
 * 添加资讯分类
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('operation/informationType/save', data)
}

/**
 * 更新资讯分类数据
 */
export function update(id: number, data = {}) {
  return useHttp.Put<ResOptions>(`operation/informationType/update/${id}`, data)
}

/**
 * 读取资讯分类
 */
export function read(data = {}) {
  return useHttp.Post<ResOptions<OperationInformationTypeItem>>('operation/informationType/read', data)
}

/**
 * 删除资讯分类
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('operation/informationType/delete', data)
}
