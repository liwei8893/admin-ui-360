import { request } from '@/libs/request'
import type { DictModel } from '@/store/modules/dict'

/**
 * 资讯分类 API JS
 */

export const getDict = () => request.get<DictModel[]>({ url: 'operation/informationType/getDict' })
/**
 * 获取资讯分类分页列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'operation/informationType/index',
  params,
})

/**
 * 添加资讯分类
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'operation/informationType/save',
  data,
})

/**
 * 更新资讯分类数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `operation/informationType/update/${id}`,
  data,
})

/**
 * 读取资讯分类
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'operation/informationType/read',
  data,
})

/**
 * 将资讯分类删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'operation/informationType/delete',
  data,
})
