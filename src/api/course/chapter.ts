import { request } from '@/libs/request'

/**
 * 课程大纲 API
 */

/**
 * 获取课时文件列表
 * @param {object} params 查询参数
 * @returns {Promise<ResOptions>} 返回课时文件数据
 */
export function getPeriodsFile(params = {}) {
  return request.get({
    url: 'course/chapter/getPeriodsFile',
    params,
  })
}

/**
 * 保存课时文件
 * @param {object} params 保存参数
 * @returns {Promise<ResOptions>} 返回保存操作结果
 */
export function savePeriodsFile(params = {}) {
  return request.post({
    url: 'course/chapter/savePeriodsFile',
    params,
  })
}

/**
 * 获取课程大纲分页列表
 * @param {object} params 查询参数
 * @returns {Promise<BasicFetchResult<CourseChapterItem>>} 返回分页数据列表，包含课程大纲数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'course/chapter/index',
    params,
  })
}

/**
 * 获取课程大纲树形结构
 * @returns {Promise<ResOptions<CourseChapterTree[]>>} 返回树形结构数据，用于层级展示课程大纲
 */
export function tree() {
  return request.get({
    url: 'course/chapter/tree',
  })
}

/**
 * 添加课程大纲
 * @param {object} data 保存参数
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的课程大纲数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'course/chapter/save',
    data,
  })
}

/**
 * 更新课程大纲数据
 * @param {number} id 大纲ID
 * @param {object} data 更新参数
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `course/chapter/update/${id}`,
    data,
  })
}

/**
 * 读取课程大纲详情
 * @param {object} data 读取参数
 * @returns {Promise<ResOptions<CourseChapterItem>>} 返回指定的课程大纲数据
 */
export function read(data = {}) {
  return request.get({
    url: 'course/chapter/read',
    data,
  })
}

/**
 * 删除课程大纲
 * @param {object} data 删除参数
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'course/chapter/delete',
    data,
  })
}
