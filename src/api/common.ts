import type { RequestResult, RequestUploadFileOptions } from '@/libs/request/src/types'
import { request as http } from '@/libs/request'
import { request } from '@/utils/request'

/**
 * 通用 API
 */

export default {
  /**
   * 获取用户列表
   * @returns {Promise<ResOptions>} 返回用户列表
   */
  getUserList(params = {}) {
    return request({
      url: 'system/common/getUserList',
      method: 'get',
      params,
    })
  },

  /**
   * 通过id列表获取用户基础信息
   * @returns {Promise<ResOptions>} 返回指定用户ID列表的基础信息
   */
  getUserInfoByIds(data = {}) {
    return request({
      url: 'system/common/getUserInfoByIds',
      method: 'post',
      data,
    })
  },

  /**
   * 获取部门列表
   * @returns {Promise<ResOptions>} 返回部门树形列表
   */
  getDeptTreeList(params = {}) {
    return request({
      url: 'system/common/getDeptTreeList',
      method: 'get',
      params,
    })
  },

  /**
   * 获取角色列表
   * @returns {Promise<ResOptions>} 返回角色列表
   */
  getRoleList(params = {}) {
    return request({
      url: 'system/common/getRoleList',
      method: 'get',
      params,
    })
  },

  /**
   * 获取岗位列表
   * @returns {Promise<ResOptions>} 返回岗位列表
   */
  getPostList(params = {}) {
    return request({
      url: 'system/common/getPostList',
      method: 'get',
      params,
    })
  },

  /**
   * 获取公告列表
   * @returns {Promise<ResOptions>} 返回公告列表
   */
  getNoticeList(params = {}) {
    return request({
      url: 'system/common/getNoticeList',
      method: 'get',
      params,
    })
  },

  /**
   * 清除所有缓存
   * @returns {Promise<ResOptions>} 返回清除缓存操作结果
   */
  clearAllCache() {
    return request({
      url: 'system/common/clearAllCache',
      method: 'get',
    })
  },

  /**
   * 获取所有文件
   * @returns {Promise<ResOptions>} 返回所有文件列表
   */
  getAllFiles(params = {}) {
    return request({
      url: 'system/getAllFiles',
      method: 'get',
      params,
    })
  },

  /**
   * 获取上传七牛云token
   * @returns {Promise<ResOptions>} 返回七牛云上传token
   */
  getUploadToken(params) {
    return request({
      url: 'system/getUploadToken',
      method: 'get',
      params,
    })
  },

  /**
   * 七牛云上传之后保存附件信息
   * @returns {Promise<ResOptions>} 返回保存附件信息结果
   */
  saveUploadInfo(data) {
    return request({
      url: 'system/saveUploadInfo',
      method: 'post',
      data,
    })
  },

  /**
   * 上传图片接口
   * @returns {Promise<ResOptions>} 返回上传图片结果
   */
  uploadImage(data = {}) {
    return request({
      url: 'system/uploadImage',
      method: 'post',
      timeout: 30000,
      data,
    })
  },

  /**
   * 上传文件接口
   * @returns {Promise<ResOptions>} 返回上传文件结果
   */
  uploadFile(data = {}) {
    return request({
      url: 'system/uploadFile',
      method: 'post',
      timeout: 30000,
      data,
    })
  },

  /**
   * 分片上传接口
   * @returns {Promise<ResOptions>} 返回分片上传结果
   */
  chunkUpload(data = {}) {
    return request({
      url: 'system/chunkUpload',
      method: 'post',
      timeout: 30000,
      data,
    })
  },

  /**
   * 保存网络图片
   * @returns {Promise<ResOptions>} 返回保存网络图片结果
   */
  saveNetWorkImage(data = {}) {
    return request({
      url: 'system/saveNetworkImage',
      method: 'post',
      data,
    })
  },

  /**
   * 获取登录日志列表
   * @returns {Promise<ResOptions>} 返回登录日志列表
   */
  getLoginLogList(params = {}) {
    return request({
      url: 'system/common/getLoginLogList',
      method: 'get',
      params,
    })
  },

  /**
   * 获取操作日志列表
   * @returns {Promise<ResOptions>} 返回操作日志列表
   */
  getOperationLogList(params = {}) {
    return request({
      url: 'system/common/getOperationLogList',
      method: 'get',
      params,
    })
  },

  /**
   * 通用导入Excel
   * @param {string} url 导入接口地址
   * @param {RequestUploadFileOptions} data 上传文件数据
   * @returns {Promise<RequestResult>} 返回导入结果
   */
  importExcel(url, data: RequestUploadFileOptions) {
    return http.uploadFile<RequestResult>({
      url,
      timeout: 6 * 60 * 1000,
    }, data)
  },

  /**
   * 下载通用方法
   * @param {string} url 下载接口地址
   * @returns {Promise<Response>} 返回下载响应
   */
  download(url: string) {
    return useHttp.Post<Response>(url)
  },

  /**
   * 快捷查询字典
   * @param {string} code 字典编码
   * @returns {Promise<ResOptions>} 返回指定编码的字典数据
   */
  getDict(code) {
    return request({
      url: `system/dataDict/list?code=${code}`,
      method: 'get',
    })
  },

  /**
   * 快捷查询多个字典
   * @param {string[]} codes 字典编码数组
   * @returns {Promise<ResOptions>} 返回多个字典数据
   */
  getDicts(codes) {
    return request({
      url: `system/dataDict/lists?codes=${codes.join(',')}`,
      method: 'get',
    })
  },

  /**
   * 获取模块列表
   * @returns {Promise<ResOptions>} 返回模块列表
   */
  getModuleList() {
    return request({
      url: 'setting/common/getModuleList',
      method: 'get',
    })
  },

  /**
   * 查询平台下拉
   * @returns {Promise<ResOptions>} 返回平台下拉列表
   */
  getPlatformSelect() {
    return request({
      url: 'system/dept/platformSelect',
      method: 'get',
    })
  },

  /**
   * 查询题库下拉
   * @returns {Promise<ResOptions>} 返回题库下拉列表
   */
  getKnowSelect() {
    return request({
      url: 'question/knows/getDictData',
      method: 'get',
    })
  },

  /**
   * 通过ID下载文件
   * @param {number} id 文件ID
   * @returns {Promise<Response>} 返回文件下载响应
   */
  downloadById(id) {
    return request({
      url: `system/downloadById?id=${id}`,
      method: 'get',
    })
  },

  /**
   * 通过Hash下载文件
   * @param {string} hash 文件Hash
   * @returns {Promise<Response>} 返回文件下载响应
   */
  downloadByHash(hash) {
    return request({
      url: `system/downloadByHash?hash=${hash}`,
      method: 'get',
    })
  },

  /**
   * 通过ID获取文件信息
   * @param {number} id 文件ID
   * @returns {Promise<ResOptions>} 返回文件信息
   */
  getFileInfoById(id) {
    return request({
      url: `system/getFileInfoById?id=${id}`,
      method: 'get',
    })
  },

  /**
   * 通过Hash获取文件信息
   * @param {string} hash 文件Hash
   * @returns {Promise<ResOptions>} 返回文件信息
   */
  getFileInfoByHash(hash) {
    return request({
      url: `system/getFileInfoByHash?hash=${hash}`,
      method: 'get',
    })
  },
}
