import { request } from '@/utils/request.js'

/**
 * 课程分类 API JS
 */

export default {
  /**
   * 获取课程分类列表
   * @returns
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
   * @returns
   */
  tree() {
    return request({
      url: 'course/basisType/tree',
      method: 'get',
    })
  },

  /**
   * 添加课程分类
   * @returns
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
   * @returns
   */
  update(id, data = {}) {
    return request({
      url: 'course/basisType/update/' + id,
      method: 'put',
      data,
    })
  },

  /**
   * 读取课程分类
   * @returns
   */
  read(data = {}) {
    return request({
      url: 'course/basisType/read',
      method: 'get',
      data,
    })
  },

  /**
   * 更改课程分类数据
   * @returns
   */
  changeStatus(data = {}) {
    return request({
      url: 'course/basisType/changeStatus',
      method: 'put',
      data,
    })
  },
}
