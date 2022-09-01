import { request } from '@/utils/request.js'

/**
 * 错题表 API JS
 */

export default {
  /**
   * 获取错题表分页列表
   * @returns
   */
  getList(params = {}) {
    return request({
      url: 'question/history/index',
      method: 'get',
      params,
    })
  },

  /**
   * 添加错题表
   * @returns
   */
  save(data = {}) {
    return request({
      url: 'question/history/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新错题表数据
   * @returns
   */
  update(id, data = {}) {
    return request({
      url: 'question/history/update/' + id,
      method: 'put',
      data,
    })
  },

  /**
   * 读取错题表
   * @returns
   */
  read(data = {}) {
    return request({
      url: 'question/history/read',
      method: 'get',
      data,
    })
  },

  /**
   * 错题表导出
   * @returns
   */
  exportExcel(params = {}) {
    return request({
      url: 'question/history/export',
      method: 'post',
      responseType: 'blob',
      params,
    })
  },
}
