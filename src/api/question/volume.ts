import { request } from '@/libs/request'

/**
 * 黄冈密卷 API JS
 */

/**
 * 获取黄冈密卷分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'question/denseVolume/index',
    params,
  })
}

/**
 * 添加黄冈密卷
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'question/denseVolume/save',
    data,
  })
}

/**
 * 更新黄冈密卷数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `question/denseVolume/update/${id}`,
    data,
  })
}

/**
 * 读取黄冈密卷
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'question/denseVolume/read',
    data,
  })
}

/**
 * 将黄冈密卷删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'question/denseVolume/delete',
    data,
  })
}

/**
 * 从回收站获取黄冈密卷数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'question/denseVolume/recycle',
    params,
  })
}

/**
 * 恢复黄冈密卷数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'question/denseVolume/recovery',
    data,
  })
}

/**
 * 真实删除黄冈密卷
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'question/denseVolume/realDelete',
    data,
  })
}
