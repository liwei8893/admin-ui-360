import { request } from '@/libs/request'

/**
 * 黄冈密卷 API JS
 */

/**
 * 获取黄冈密卷分页列表
 * @returns
 */
export const getList = (params = {}) => request.get({
  url: 'question/denseVolume/index',
  params,
})

/**
 * 添加黄冈密卷
 * @returns
 */
export const save = (data = {}) => request.post({
  url: 'question/denseVolume/save',
  data,
})

/**
 * 更新黄冈密卷数据
 * @returns
 */
export const update = (id, data = {}) => request.put({
  url: `question/denseVolume/update/${id}`,
  data,
})

/**
 * 读取黄冈密卷
 * @returns
 */
export const read = (data = {}) => request.get({
  url: 'question/denseVolume/read',
  data,
})

/**
 * 将黄冈密卷删除，有软删除则移动到回收站
 * @returns
 */
export const deletes = data => request.delete({
  url: 'question/denseVolume/delete',
  data,
})

/**
 * 从回收站获取黄冈密卷数据列表
 * @returns
 */
export const getRecycleList = (params = {}) => request.get({
  url: 'question/denseVolume/recycle',
  params,
})

/**
 * 恢复黄冈密卷数据
 * @returns
 */
export const recoverys = data => request.put({
  url: 'question/denseVolume/recovery',
  data,
})

/**
 * 真实删除黄冈密卷
 * @returns
 */
export const realDeletes = data => request.delete({
  url: 'question/denseVolume/realDelete',
  data,
})
