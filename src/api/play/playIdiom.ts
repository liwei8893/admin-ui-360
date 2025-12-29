import { request } from '@/libs/request'

/**
 * 成语接龙 API
 */

/**
 * 获取成语接龙最大ID
 * @returns {Promise<ResOptions<{maxId: number}>>} 返回当前最大ID
 */
export function getMaxId() {
  return request.get({
    url: 'play/idiom/getMaxId',
  })
}

/**
 * 获取成语接龙分页列表
 * @returns {Promise<BasicFetchResult<PlayIdiomItem>>} 返回分页数据列表，包含成语接龙数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'play/idiom/index',
    params,
  })
}

/**
 * 添加成语接龙
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的成语接龙数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'play/idiom/save',
    data,
  })
}

/**
 * 更新成语接龙数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `play/idiom/update/${id}`,
    data,
  })
}

/**
 * 读取成语接龙
 * @returns {Promise<ResOptions<PlayIdiomItem>>} 返回指定的成语接龙数据
 */
export function read(data = {}) {
  return request.get({
    url: 'play/idiom/read',
    data,
  })
}

/**
 * 删除成语接龙
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'play/idiom/delete',
    data,
  })
}

/**
 * 从回收站获取成语接龙数据列表
 * @returns {Promise<ResOptions<PlayIdiomItem[]>>} 返回回收站中的成语接龙数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'play/idiom/recycle',
    params,
  })
}

/**
 * 恢复成语接龙数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'play/idiom/recovery',
    data,
  })
}

/**
 * 真实删除成语接龙
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'play/idiom/realDelete',
    data,
  })
}
