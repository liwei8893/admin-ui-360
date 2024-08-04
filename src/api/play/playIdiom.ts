import { request } from '@/libs/request'

/**
 * 成语接龙 API JS
 */

export function getMaxId() {
  return request.get({
    url: 'play/idiom/getMaxId',
  })
}
/**
 * 获取成语接龙分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'play/idiom/index',
    params,
  })
}

/**
 * 添加成语接龙
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'play/idiom/save',
    data,
  })
}

/**
 * 更新成语接龙数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `play/idiom/update/${id}`,
    data,
  })
}

/**
 * 读取成语接龙
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'play/idiom/read',
    data,
  })
}

/**
 * 将成语接龙删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'play/idiom/delete',
    data,
  })
}

/**
 * 从回收站获取成语接龙数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'play/idiom/recycle',
    params,
  })
}

/**
 * 恢复成语接龙数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'play/idiom/recovery',
    data,
  })
}

/**
 * 真实删除成语接龙
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'play/idiom/realDelete',
    data,
  })
}
