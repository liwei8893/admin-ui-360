import { request } from '@/libs/request'

/**
 * 试卷记录 API JS
 */

/**
 * 获取试卷记录分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/examHistory/index',
    params,
  })
}

/**
 * 添加试卷记录
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'question/examHistory/save',
    data,
  })
}

/**
 * 更新试卷记录数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/examHistory/update/${id}`,
    data,
  })
}

/**
 * 读取试卷记录
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'question/examHistory/read',
    data,
  })
}

/**
 * 将试卷记录删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'question/examHistory/delete',
    data,
  })
}

/**
 * 从回收站获取试卷记录数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/examHistory/recycle',
    params,
  })
}

/**
 * 恢复试卷记录数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'question/examHistory/recovery',
    data,
  })
}

/**
 * 真实删除试卷记录
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/examHistory/realDelete',
    data,
  })
}
/**
 * 试卷记录导出
 * @returns
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'question/examHistory/export',
    responseType: 'blob',
    params,
  })
}
