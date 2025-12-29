import type { DictModel } from '@/store/modules/dict'
import { request } from '@/libs/request'

/**
 * 资讯分类 API
 */

/**
 * 获取资讯分类字典数据
 * @returns {Promise<DictModel[]>} 返回字典数据列表
 */
export const getDict = () => request.get<DictModel[]>({ url: 'operation/informationType/getDict' })

/**
 * 获取资讯分类分页列表
 * @returns {Promise<BasicFetchResult<OperationInformationTypeItem>>} 返回分页数据列表，包含资讯分类数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/informationType/index',
    params,
  })
}

/**
 * 添加资讯分类
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的资讯分类数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/informationType/save',
    data,
  })
}

/**
 * 更新资讯分类数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/informationType/update/${id}`,
    data,
  })
}

/**
 * 读取资讯分类
 * @returns {Promise<ResOptions<OperationInformationTypeItem>>} 返回指定的资讯分类数据
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/informationType/read',
    data,
  })
}

/**
 * 删除资讯分类
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/informationType/delete',
    data,
  })
}
