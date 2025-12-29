import { request } from '@/utils/request'

/**
 * 体验课管理 API
 */

export default {
  /**
   * 获取体验课管理分页列表
   * @param {object} params 查询参数
   * @returns {Promise<BasicFetchResult<CourseIndexItem>>} 返回分页数据列表，包含体验课管理数据项
   */
  getList(params = {}) {
    return request({
      url: 'course/exp/index',
      method: 'get',
      params,
    })
  },

  /**
   * 添加体验课管理
   * @param {object} data 保存参数
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的体验课管理数据ID
   */
  save(data = {}) {
    return request({
      url: 'course/exp/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新体验课管理数据
   * @param {number} id 体验课管理ID
   * @param {object} data 更新参数
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `course/exp/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 读取体验课管理详情
   * @param {object} data 读取参数
   * @returns {Promise<ResOptions<CourseIndexItem>>} 返回指定的体验课管理数据
   */
  read(data = {}) {
    return request({
      url: 'course/exp/read',
      method: 'get',
      data,
    })
  },

  /**
   * 删除体验课管理
   * @param {object} data 删除参数
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'course/exp/delete',
      method: 'delete',
      data,
    })
  },
}
