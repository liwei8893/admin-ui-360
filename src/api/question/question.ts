import { request } from '@/libs/request'

/**
 * 题库管理 API JS
 */

/**
 * 获取题库管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/list/index',
    params,
  })
}

/**
 * 添加题库管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'question/list/save',
    data,
  })
}

/**
 * 更新题库管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/list/update/${id}`,
    data,
  })
}

/**
 * 读取题库管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'question/list/read',
    data,
  })
}

/**
 * 将题库管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'question/list/delete',
    data,
  })
}

/**
 * 从回收站获取题库管理数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/list/recycle',
    params,
  })
}

/**
 * 恢复题库管理数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'question/list/recovery',
    data,
  })
}

/**
 * 真实删除题库管理
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/list/realDelete',
    data,
  })
}
/**
 * 更改题库管理数据
 * @returns
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'question/list/changeStatus',
    data,
  })
}

export function getCourseQuestion(params) {
  return request.get({
    url: 'question/list/getCourseQuestion',
    params,
  })
}
