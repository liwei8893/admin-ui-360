import { request } from '@/libs/request'
import type { BasicFetchResult, BasicPageParams } from '@/types/request'

/**
 * 课程大纲 API JS
 */

/**
 * 获取课程大纲列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'course/chapter/index',
  params,
})

/**
 * 获取课程大纲选择树
 * @returns
 */
export const tree = () => request.get({
  url: 'course/chapter/tree',
})

/**
 * 添加课程大纲
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'course/chapter/save',
  data,
})

/**
 * 更新课程大纲数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `course/chapter/update/${id}`,
  data,
})

/**
 * 读取课程大纲
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'course/chapter/read',
  data,
})

/**
 * 将课程大纲删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'course/chapter/delete',
  data,
})

