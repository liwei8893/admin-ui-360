import type { RequestResult, RequestUploadFileOptions } from '@/libs/request/src/types'
import { request } from '@/utils/request'
import { request as http } from '@/libs/request'

export default {
  /**
   * 获取用户列表
   * @returns
   */
  getUserList(params = {}) {
    return request({
      url: 'system/common/getUserList',
      method: 'get',
      params,
    })
  },

  /**
   * 通过id 列表获取用户基础信息
   * @returns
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
   * @returns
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
   * @returns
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
   * @returns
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
   * @returns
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
   * @returns
   */
  clearAllCache() {
    return request({
      url: 'system/common/clearAllCache',
      method: 'get',
    })
  },

  /**
   * 获取所有文件
   * @returns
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
   * @param params
   * @returns {*}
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
   * @param data
   * @returns {*}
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
   * @returns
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
   * @returns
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
   * @returns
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
   * @returns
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
   */
  importExcel(url, data: RequestUploadFileOptions) {
    return http.uploadFile<RequestResult>({
      url,
    }, data)
  },

  /**
   * 下载通用方法
   */
  download(url, method = 'post') {
    return request({ url, method, responseType: 'blob' })
  },

  /**
   * 快捷查询字典
   */
  getDict(code) {
    return request({
      url: `system/dataDict/list?code=${code}`,
      method: 'get',
    })
  },

  /**
   * 快捷查询多个字典
   */
  getDicts(codes) {
    return request({
      url: `system/dataDict/lists?codes=${codes.join(',')}`,
      method: 'get',
    })
  },

  /**
   * 获取模块列表
   */
  getModuleList() {
    return request({
      url: 'setting/common/getModuleList',
      method: 'get',
    })
  },
  /**
   * 查询平台下拉
   * @returns {*}
   */
  getPlatformSelect: () => {
    return request({
      url: 'system/dept/platformSelect',
      method: 'get',
    })
  },

  // 查询题库下拉
  getKnowSelect: () => {
    return request({
      url: 'question/knows/getDictData',
      method: 'get',
    })
  },

  downloadById(id) {
    return request({
      url: `system/downloadById?id=${id}`,
      method: 'get',
    })
  },

  downloadByHash(hash) {
    return request({
      url: `system/downloadByHash?hash=${hash}`,
      method: 'get',
    })
  },

  getFileInfoById(id) {
    return request({
      url: `system/getFileInfoById?id=${id}`,
      method: 'get',
    })
  },

  getFileInfoByHash(hash) {
    return request({
      url: `system/getFileInfoByHash?hash=${hash}`,
      method: 'get',
    })
  },
}
