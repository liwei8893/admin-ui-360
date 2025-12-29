import { request } from '@/libs/request'

/**
 * 图片配置 API
 */

/**
 * 获取图片配置分页列表
 * @returns {Promise<BasicFetchResult<PayImgItem>>} 返回分页数据列表，包含图片配置数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/img/index',
    params,
  })
}

/**
 * 添加图片配置
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的图片配置数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/img/save',
    data,
  })
}

/**
 * 更新图片配置数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/img/update/${id}`,
    data,
  })
}

/**
 * 读取图片配置
 * @returns {Promise<ResOptions<PayImgItem>>} 返回指定的图片配置数据
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/img/read',
    data,
  })
}

/**
 * 删除图片配置
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/img/delete',
    data,
  })
}

/**
 * 从回收站获取图片配置数据列表
 * @returns {Promise<ResOptions<PayImgItem[]>>} 返回回收站中的图片配置数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/img/recycle',
    params,
  })
}

/**
 * 恢复图片配置数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/img/recovery',
    data,
  })
}

/**
 * 真实删除图片配置
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/img/realDelete',
    data,
  })
}
