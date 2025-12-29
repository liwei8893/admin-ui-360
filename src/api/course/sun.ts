import { request } from '@/libs/request'

/**
 * 晒一晒 API
 */

/**
 * 获取晒一晒分页列表
 * @param {object} params 查询参数
 * @returns {Promise<BasicFetchResult<CourseSunItem>>} 返回分页数据列表，包含晒一晒数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/sun/index',
    params,
  })
}

/**
 * 添加晒一晒
 * @param {object} data 保存参数
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的晒一晒数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'course/sun/save',
    data,
  })
}

/**
 * 更新晒一晒数据
 * @param {number} id 晒一晒ID
 * @param {object} data 更新参数
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/sun/update/${id}`,
    data,
  })
}

/**
 * 读取晒一晒详情
 * @param {object} data 读取参数
 * @returns {Promise<ResOptions<CourseSunItem>>} 返回指定的晒一晒数据
 */
export function read(data = {}) {
  return request.get({
    url: 'course/sun/read',
    data,
  })
}

/**
 * 删除晒一晒
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'course/sun/delete',
    data,
  })
}
