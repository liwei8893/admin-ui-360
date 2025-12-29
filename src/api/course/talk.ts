import { request } from '@/libs/request'

/**
 * 讲一讲审核 API
 */

/**
 * 获取讲一讲审核分页列表
 * @param {object} params 查询参数
 * @returns {Promise<BasicFetchResult<CourseTalkItem>>} 返回分页数据列表，包含讲一讲审核数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/talk/index',
    params,
  })
}

/**
 * 添加讲一讲审核
 * @param {object} data 保存参数
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的讲一讲审核数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'course/talk/save',
    data,
  })
}

/**
 * 更新讲一讲审核数据
 * @param {number} id 审核ID
 * @param {object} data 更新参数
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/talk/update/${id}`,
    data,
  })
}

/**
 * 读取讲一讲审核详情
 * @param {object} data 读取参数
 * @returns {Promise<ResOptions<CourseTalkItem>>} 返回指定的讲一讲审核数据
 */
export function read(data = {}) {
  return request.get({
    url: 'course/talk/read',
    data,
  })
}

/**
 * 将讲一讲审核删除，有软删除则移动到回收站
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'course/talk/delete',
    data,
  })
}
