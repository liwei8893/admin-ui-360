import { request } from '@/libs/request'

/**
 * 晒一晒 API JS
 */

/**
 * 获取晒一晒分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/sun/index',
    params,
  })
}

/**
 * 添加晒一晒
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'course/sun/save',
    data,
  })
}

/**
 * 更新晒一晒数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/sun/update/${id}`,
    data,
  })
}

/**
 * 读取晒一晒
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'course/sun/read',
    data,
  })
}

/**
 * 将晒一晒删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'course/sun/delete',
    data,
  })
}
