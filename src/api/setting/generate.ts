import { request } from '@/utils/request'

/**
 * 代码生成 API
 */

export default {
  /**
   * 获取代码生成列表
   * @returns {Promise<BasicFetchResult<GenerateItem>>} 返回分页数据列表，包含代码生成数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'setting/code/index',
      method: 'get',
      params,
    })
  },

  /**
   * 删除代码生成
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'setting/code/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 编辑生成信息
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(data = {}) {
    return request({
      url: 'setting/code/update',
      method: 'post',
      data,
    })
  },

  /**
   * 读取数据表信息
   * @param params - 表名参数
   * @returns {Promise<ResOptions>} 返回数据表信息
   */
  readTable(params = {}) {
    return request({
      url: 'setting/code/readTable',
      method: 'get',
      params,
    })
  },

  /**
   * 生成代码
   * @returns {Promise<Blob>} 返回生成的代码文件blob
   */
  generateCode(data = {}) {
    return request({
      url: 'setting/code/generate',
      method: 'post',
      responseType: 'blob',
      data,
    })
  },

  /**
   * 装载数据表
   * @returns {Promise<ResOptions>} 返回装载操作结果
   */
  loadTable(data = {}) {
    return request({
      url: 'setting/code/loadTable',
      method: 'post',
      data,
    })
  },

  /**
   * 同步数据表
   * @param data - 表名
   * @returns {Promise<ResOptions>} 返回同步操作结果
   */
  sync(data) {
    return request({
      url: `setting/code/sync/${data}`,
      method: 'put',
    })
  },

  /**
   * 预览代码
   * @param params - 预览参数
   * @returns {Promise<ResOptions>} 返回代码预览内容
   */
  preview(params = {}) {
    return request({
      url: 'setting/code/preview',
      method: 'get',
      params,
    })
  },

  /**
   * 获取表中字段信息
   * @param params - 表名参数
   * @returns {Promise<ResOptions>} 返回表字段信息
   */
  getTableColumns(params = {}) {
    return request({
      url: 'setting/code/getTableColumns',
      method: 'get',
      params,
    })
  },

  /**
   * 获取所有模型
   * @returns {Promise<ResOptions>} 返回所有模型列表
   */
  getModels() {
    return request({
      url: 'setting/code/getModels',
      method: 'get',
    })
  },
}
