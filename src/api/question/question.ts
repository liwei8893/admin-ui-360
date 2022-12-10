import { request } from '@/libs/request'

/**
 * 题库管理 API JS
 */

/**
 * 获取题库管理分页列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'question/list/index',
  params,
})

/**
 * 添加题库管理
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'question/list/save',
  data,
})

/**
 * 更新题库管理数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `question/list/update/${id}`,
  data,
})

/**
 * 读取题库管理
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'question/list/read',
  data,
})

/**
 * 将题库管理删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'question/list/delete',
  data,
})

/**
 * 从回收站获取题库管理数据列表
 * @returns
 */
export const getRecycleList = (params = {}) => request.get({
  url: 'question/list/recycle',
  params,
})

/**
 * 恢复题库管理数据
 * @returns
 */
export const recoverys = data => request.put({
  url: 'question/list/recovery',
  data,
})

/**
 * 真实删除题库管理
 * @returns
 */
export const realDeletes = data => request.delete({
  url: 'question/list/realDelete',
  data,
})
/**
 * 更改题库管理数据
 * @returns
 */
export const changeStatus = (data = {}) => request.put({
  url: 'question/list/changeStatus',
  data,
})

export const getCourseQuestion = params => request.get({
  url: 'question/list/getCourseQuestion',
  params,
})
