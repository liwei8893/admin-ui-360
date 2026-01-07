export default {
  getUserList(params: object = {}) {
    return useHttp.Get<ResOptions>('system/common/getUserList', { params })
  },

  getUserInfoByIds(data: object = {}) {
    return useHttp.Post<ResOptions>('system/common/getUserInfoByIds', data)
  },

  getDeptTreeList(params = {}) {
    return useHttp.Get<ResOptions>('system/common/getDeptTreeList', { params })
  },

  getRoleList(params = {}) {
    return useHttp.Get<ResOptions>('system/common/getRoleList', { params })
  },

  getPostList(params = {}) {
    return useHttp.Get<ResOptions>('system/common/getPostList', { params })
  },

  getNoticeList(params: object = {}) {
    return useHttp.Get<ResOptions>('system/common/getNoticeList', { params })
  },

  clearAllCache() {
    return useHttp.Get<ResOptions>('system/common/clearAllCache')
  },

  getAllFiles(params = {}) {
    return useHttp.Get<ResOptions>('system/getAllFiles', { params })
  },

  getUploadToken(params) {
    return useHttp.Get<ResOptions>('system/getUploadToken', { params, shareRequest: false })
  },

  saveUploadInfo(data: object) {
    return useHttp.Post<ResOptions>('system/saveUploadInfo', data)
  },

  uploadImage(data: object = {}) {
    return useHttp.Post<ResOptions>('system/uploadImage', data, { timeout: 30000 })
  },

  uploadFile(data: object = {}) {
    return useHttp.Post<ResOptions>('system/uploadFile', data, { timeout: 30000 })
  },

  chunkUpload(data: object = {}) {
    return useHttp.Post<ResOptions>('system/chunkUpload', data, { timeout: 30000 })
  },

  saveNetWorkImage(data: object = {}) {
    return useHttp.Post<ResOptions>('system/saveNetworkImage', data)
  },

  getLoginLogList(params: object = {}) {
    console.log(params)
    return useHttp.Get<ResOptions>('system/common/getLoginLogList', { params })
  },

  getOperationLogList(params: object = {}) {
    return useHttp.Get<ResOptions>('system/common/getOperationLogList', { params })
  },

  importExcel(url: string, data: object) {
    return useHttp.Post(url, data, { timeout: 6 * 60 * 1000 })
  },

  download(url: string) {
    return useHttp.Post<Response>(url)
  },

  getDict(code: string) {
    return useHttp.Get<ResOptions>(`system/dataDict/list?code=${code}`)
  },

  getDicts(codes: string[]) {
    return useHttp.Get<ResOptions>(`system/dataDict/lists?codes=${codes.join(',')}`)
  },

  getModuleList() {
    return useHttp.Get<ResOptions>('setting/common/getModuleList')
  },

  getPlatformSelect() {
    return useHttp.Get<ResOptions>('system/dept/platformSelect')
  },

  /**
   * 查询题库下拉
   */
  getKnowSelect() {
    return useHttp.Get<ResOptions>('question/knows/getDictData')
  },
  /**
   * 通过ID获取文件信息
   */
  getFileInfoById(id) {
    return useHttp.Get<ResOptions>(`system/getFileInfoById?id=${id}`)
  },

  /**
   * 通过Hash获取文件信息
   */
  getFileInfoByHash(hash) {
    return useHttp.Get<ResOptions>(`system/getFileInfoByHash?hash=${hash}`)
  },
}
