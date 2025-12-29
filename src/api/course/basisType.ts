import { request } from '@/utils/request'

/**
 * 课程分类 API
 */

export default {
  /**
   * 获取课程分类列表
   * @param {object} params 查询参数
   * @returns {Promise<ResOptions>} 返回课程分类分页列表
   */
  getList(params = {}) {
    return request({
      url: 'course/basisType/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取课程分类选择树
   * @returns {Promise<ResOptions>} 返回课程分类树形结构
   */
  tree() {
    return request({
      url: 'course/basisType/tree',
      method: 'get',
    })
  },

  /**
   * 添加课程分类
   * @param {object} data 保存参数
   * @returns {Promise<ResOptions>} 返回创建结果
   */
  save(data = {}) {
    return request({
      url: 'course/basisType/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新课程分类数据
   * @param {number} id 分类ID
   * @param {object} data 更新参数
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `course/basisType/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 读取课程分类详情
   * @param {object} data 读取参数
   * @returns {Promise<ResOptions>} 返回指定的课程分类数据
   */
  read(data = {}) {
    return request({
      url: 'course/basisType/read',
      method: 'get',
      data,
    })
  },

  /**
   * 更改课程分类状态
   * @param {object} data 状态更改参数
   * @returns {Promise<ResOptions>} 返回状态更改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'course/basisType/changeStatus',
      method: 'put',
      data,
    })
  },
}
