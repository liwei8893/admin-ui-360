import { request } from '@/libs/request'

/**
 * 课程大纲 API JS
 */

export function getPeriodsFile(params = {}) {
  return request.get({
    url: 'course/chapter/getPeriodsFile',
    params,
  })
}
export function savePeriodsFile(params = {}) {
  return request.post({
    url: 'course/chapter/savePeriodsFile',
    params,
  })
}

/**
 * 获取课程大纲列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/chapter/index',
    params,
  })
}

/**
 * 获取课程大纲选择树
 * @returns
 */
export function tree() {
  return request.get({
    url: 'course/chapter/tree',
  })
}

/**
 * 添加课程大纲
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'course/chapter/save',
    data,
  })
}

/**
 * 更新课程大纲数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/chapter/update/${id}`,
    data,
  })
}

/**
 * 读取课程大纲
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'course/chapter/read',
    data,
  })
}

/**
 * 将课程大纲删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'course/chapter/delete',
    data,
  })
}
