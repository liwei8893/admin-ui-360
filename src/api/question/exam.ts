import { request } from '@/libs/request'

/**
 * 试卷表 API JS
 */

/**
 * 获取试卷表分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/exam/index',
    params,
  })
}

/**
 * 添加试卷表
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'question/exam/save',
    data,
  })
}

/**
 * 更新试卷表数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/exam/update/${id}`,
    data,
  })
}

/**
 * 读取试卷表
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'question/exam/read',
    data,
  })
}

/**
 * 将试卷表删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'question/exam/delete',
    data,
  })
}

/**
 * 从回收站获取试卷表数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/exam/recycle',
    params,
  })
}

/**
 * 恢复试卷表数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'question/exam/recovery',
    data,
  })
}

/**
 * 真实删除试卷表
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/exam/realDelete',
    data,
  })
}
export function changeSort(data: { id: number, sort: number }) {
  return request.put({
    url: 'question/exam/changeSort',
    data,
  })
}
