import { request } from '@/libs/request'
import type { BasicFetchResult, BasicPageParams } from '@/types/request'

/**
 * 题库管理 API JS
 */

/**
 * 获取题库管理分页列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'question/knows/index',
  params,
})

/**
 * 添加题库管理
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'question/knows/save',
  data,
})

/**
 * 更新题库管理数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `question/knows/update/${id}`,
  data,
})

/**
 * 读取题库管理
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'question/knows/read',
  data,
})

/**
 * 将题库管理删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'question/knows/delete',
  data,
})

