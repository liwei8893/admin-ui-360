import { request } from '@/utils/request'

/**
 * 课时详情表 API
 */

export default {
  /**
   * 获取课时详情表分页列表
   * @param {object} params 查询参数
   * @returns {Promise<BasicFetchResult<CourseBasisItem>>} 返回分页数据列表，包含课时详情数据项
   */
  getList(params = {}) {
    return request({
      url: 'course/basis/index',
      method: 'get',
      params,
    })
  },

  /**
   * 获取课时详情表选择列表
   * @param {object} params 查询参数
   * @returns {Promise<ResOptions<CourseBasisItem[]>>} 返回课时详情选择列表
   */
  getSelectList(params = {}) {
    return request({
      url: 'course/basis/list',
      method: 'get',
      params,
    })
  },

  /**
   * 添加课时详情表
   * @param {object} data 保存参数
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的课时详情数据ID
   */
  save(data = {}) {
    return request({
      url: 'course/basis/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新课时详情表数据
   * @param {number} id 课时详情ID
   * @param {object} data 更新参数
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `course/basis/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 批量更新课时详情表
   * @param {object} data 批量更新参数
   * @returns {Promise<ResOptions>} 返回批量更新操作结果
   */
  batchUpdate(data = {}) {
    return request({
      url: 'course/basis/batchUpdate',
      method: 'post',
      data,
    })
  },

  /**
   * 读取课时详情表详情
   * @param {object} data 读取参数
   * @returns {Promise<ResOptions<CourseBasisItem>>} 返回指定的课时详情数据
   */
  read(data = {}) {
    return request({
      url: 'course/basis/read',
      method: 'get',
      data,
    })
  },

  /**
   * 删除课时详情表
   * @param {object} data 删除参数
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'course/basis/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 从回收站获取课时详情表数据列表
   * @param {object} params 查询参数
   * @returns {Promise<ResOptions<CourseBasisItem[]>>} 返回回收站中的课时详情数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'course/basis/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 恢复课时详情表数据
   * @param {object} data 恢复参数
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'course/basis/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除课时详情表（永久删除）
   * @param {object} data 删除参数
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'course/basis/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更改课时详情表状态
   * @param {object} data 状态更改参数
   * @returns {Promise<ResOptions>} 返回状态更改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'course/basis/changeStatus',
      method: 'put',
      data,
    })
  },

  /**
   * 更改课程状态
   * @param {object} data 状态更改参数
   * @returns {Promise<ResOptions>} 返回课程状态更改操作结果
   */
  changeCourseStatus(data = {}) {
    return request({
      url: 'course/basis/changeCourseStatus',
      method: 'put',
      data,
    })
  },

  /**
   * 修改课时详情表数值数据
   * @param {object} data 数值操作参数
   * @returns {Promise<ResOptions>} 返回数值操作结果
   */
  numberOperation(data = {}) {
    return request({
      url: 'course/basis/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 导入课时详情表数据
   * @param {object} data 导入数据
   * @returns {Promise<ResOptions>} 返回导入操作结果
   */
  importExcel(data = {}) {
    return request({
      url: 'course/basis/import',
      method: 'post',
      data,
    })
  },

  /**
   * 下载课时详情表导入模板
   * @returns {Promise<Blob>} 返回模板文件blob
   */
  downloadTemplate() {
    return request({
      url: 'course/basis/downloadTemplate',
      method: 'post',
      responseType: 'blob',
    })
  },

  /**
   * 导出课时详情表数据
   * @param {object} params 导出参数
   * @returns {Promise<Blob>} 返回导出文件blob
   */
  exportExcel(params = {}) {
    return request({
      url: 'course/basis/export',
      method: 'post',
      responseType: 'blob',
      params,
    })
  },
}
