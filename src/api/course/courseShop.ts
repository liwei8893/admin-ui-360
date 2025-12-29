import { request } from '@/libs/request'

/**
 * 课程门店关联 API
 */

/**
 * 获取课程门店关联分页列表
 * @param {object} params 查询参数
 * @returns {Promise<BasicFetchResult<CourseShopItem>>} 返回分页数据列表，包含课程门店关联数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/shop/index',
    params,
  })
}

/**
 * 添加课程门店关联
 * @param {object} data 保存参数
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的课程门店关联数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'course/shop/save',
    data,
  })
}

/**
 * 更新课程门店关联数据
 * @param {number} id 关联ID
 * @param {object} data 更新参数
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/shop/update/${id}`,
    data,
  })
}

/**
 * 读取课程门店关联详情
 * @param {object} data 读取参数
 * @returns {Promise<ResOptions<CourseShopItem>>} 返回指定的课程门店关联数据
 */
export function read(data = {}) {
  return request.get({
    url: 'course/shop/read',
    data,
  })
}

/**
 * 删除课程门店关联
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'course/shop/delete',
    data,
  })
}

/**
 * 从回收站获取课程门店关联数据列表
 * @param {object} params 查询参数
 * @returns {Promise<ResOptions<CourseShopItem[]>>} 返回回收站中的课程门店关联数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'course/shop/recycle',
    params,
  })
}

/**
 * 恢复课程门店关联数据
 * @param {object} data 恢复参数
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'course/shop/recovery',
    data,
  })
}

/**
 * 真实删除课程门店关联（永久删除）
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'course/shop/realDelete',
    data,
  })
}
