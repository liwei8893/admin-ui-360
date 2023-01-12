import { request } from '@/libs/request'

/**
 * 轮播管理 API JS
 */

/**
 * 获取轮播管理分页列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'operation/banner/index',
  params,
})

/**
 * 添加轮播管理
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'operation/banner/save',
  data,
})

/**
 * 更新轮播管理数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `operation/banner/update/${id}`,
  data,
})

/**
 * 读取轮播管理
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'operation/banner/read',
  data,
})

/**
 * 将轮播管理删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'operation/banner/delete',
  data,
})
