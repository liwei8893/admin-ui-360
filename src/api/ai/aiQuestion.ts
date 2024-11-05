import { request } from '@/libs/request'

/**
 * 题目管理 API JS
 */

/**
 * 获取题目管理分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'ai/question/index',
    params,
  })
}

/**
 * 添加题目管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'ai/question/save',
    data,
  })
}

/**
 * 更新题目管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `ai/question/update/${id}`,
    data,
  })
}

/**
 * 读取题目管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'ai/question/read',
    data,
  })
}

/**
 * 将题目管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'ai/question/delete',
    data,
  })
}

/**
 * 从回收站获取题目管理数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'ai/question/recycle',
    params,
  })
}

/**
 * 恢复题目管理数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'ai/question/recovery',
    data,
  })
}

/**
 * 真实删除题目管理
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'ai/question/realDelete',
    data,
  })
}
/**
 * 更改题目管理数据
 * @returns
 */
export function changeStatus(data = {}) {
  return request.put({
    url: 'ai/question/changeStatus',
    data,
  })
}
export function changeSort(data: { id: number, sort: number }) {
  return request.put({
    url: 'ai/question/changeSort',
    data,
  })
}
