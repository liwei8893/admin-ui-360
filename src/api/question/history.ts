import { request } from '@/utils/request'

/**
 * 错题表 API
 */

export default {
  /**
   * 获取错题表分页列表
   * @returns {Promise<BasicFetchResult<HistoryItem>>} 返回分页数据列表，包含错题表数据项
   */
  getList(params = {}) {
    return request({
      url: 'question/history/index',
      method: 'get',
      params,
    })
  },

  /**
   * 读取错题表
   * @returns {Promise<ResOptions<HistoryItem>>} 返回指定的错题表数据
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
   * @param params - 导出参数
   * @returns {Promise<Blob>} 返回导出的Excel文件blob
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
