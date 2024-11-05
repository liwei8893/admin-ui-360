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
    url: 'question/knows/index',
    params,
  })
}

/**
 * 添加题库管理
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'question/knows/save',
    data,
  })
}

/**
 * 更新题库管理数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/knows/update/${id}`,
    data,
  })
}

/**
 * 读取题库管理
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'question/knows/read',
    data,
  })
}

/**
 * 将题库管理删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'question/knows/delete',
    data,
  })
}
