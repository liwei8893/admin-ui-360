import { request } from '@/libs/request'

/**
 * 黄冈密卷 API
 */

/**
 * 获取黄冈密卷分页列表
 * @returns {Promise<BasicFetchResult<VolumeItem>>} 返回分页数据列表，包含黄冈密卷数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/denseVolume/index',
    params,
  })
}

/**
 * 添加黄冈密卷
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的黄冈密卷数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'question/denseVolume/save',
    data,
  })
}

/**
 * 更新黄冈密卷数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/denseVolume/update/${id}`,
    data,
  })
}

/**
 * 读取黄冈密卷
 * @returns {Promise<ResOptions<VolumeItem>>} 返回指定的黄冈密卷数据
 */
export function read(data = {}) {
  return request.get({
    url: 'question/denseVolume/read',
    data,
  })
}

/**
 * 删除黄冈密卷
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'question/denseVolume/delete',
    data,
  })
}

/**
 * 从回收站获取黄冈密卷数据列表
 * @returns {Promise<ResOptions<VolumeItem[]>>} 返回回收站中的黄冈密卷数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/denseVolume/recycle',
    params,
  })
}

/**
 * 恢复黄冈密卷数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'question/denseVolume/recovery',
    data,
  })
}

/**
 * 真实删除黄冈密卷
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/denseVolume/realDelete',
    data,
  })
}
