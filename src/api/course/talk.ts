import { request } from '@/libs/request'

/**
 * 讲一讲审核 API JS
 */

/**
 * 获取讲一讲审核分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/talk/index',
    params,
  })
}

/**
 * 添加讲一讲审核
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'course/talk/save',
    data,
  })
}

/**
 * 更新讲一讲审核数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/talk/update/${id}`,
    data,
  })
}

/**
 * 读取讲一讲审核
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'course/talk/read',
    data,
  })
}

/**
 * 将讲一讲审核删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'course/talk/delete',
    data,
  })
}
