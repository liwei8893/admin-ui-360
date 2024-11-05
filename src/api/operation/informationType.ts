import type { DictModel } from '@/store/modules/dict'
import { request } from '@/libs/request'

/**
 * 资讯分类 API JS
 */

export const getDict = () => request.get<DictModel[]>({ url: 'operation/informationType/getDict' })
/**
 * 获取资讯分类分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/informationType/index',
    params,
  })
}

/**
 * 添加资讯分类
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/informationType/save',
    data,
  })
}

/**
 * 更新资讯分类数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/informationType/update/${id}`,
    data,
  })
}

/**
 * 读取资讯分类
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/informationType/read',
    data,
  })
}

/**
 * 将资讯分类删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/informationType/delete',
    data,
  })
}
