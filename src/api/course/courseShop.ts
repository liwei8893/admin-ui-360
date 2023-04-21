import { request } from '@/libs/request'

/**
 * shop API JS
 */

/**
 * 获取shop分页列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'course/shop/index',
  params,
})

/**
 * 添加shop
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'course/shop/save',
  data,
})

/**
 * 更新shop数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `course/shop/update/${id}`,
  data,
})

/**
 * 读取shop
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'course/shop/read',
  data,
})

/**
 * 将shop删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'course/shop/delete',
  data,
})

/**
 * 从回收站获取shop数据列表
 * @returns
 */
export const getRecycleList = (params = {}) => request.get({
  url: 'course/shop/recycle',
  params,
})

/**
 * 恢复shop数据
 * @returns
 */
export const recoverys = data => request.put({
  url: 'course/shop/recovery',
  data,
})

/**
 * 真实删除shop
 * @returns
 */
export const realDeletes = data => request.delete({
  url: 'course/shop/realDelete',
  data,
})
