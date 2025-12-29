import { request } from '@/utils/request'

/**
 * 字典管理 API
 */

export const dictType = {

  /**
   * 获取字典类型，无分页
   * @returns {Promise<ResOptions<DictTypeItem[]>>} 返回字典类型列表
   */
  getTypeList(params = {}) {
    return request({
      url: 'system/dictType/index',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取字典类型
   * @returns {Promise<ResOptions<DictTypeItem[]>>} 返回回收站中的字典类型列表
   */
  getRecycleTypeList(params = {}) {
    return request({
      url: 'system/dictType/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加字典类型
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的字典类型ID
   */
  save(params = {}) {
    return request({
      url: 'system/dictType/save',
      method: 'post',
      data: params,
    })
  },

  /**
   * 删除字典类型到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'system/dictType/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复字典类型数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'system/dictType/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除字典类型
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDelete(data) {
    return request({
      url: 'system/dictType/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新字典类型数据
   * @param {number} id 字典类型ID
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, params = {}) {
    return request({
      url: `system/dictType/update/${id}`,
      method: 'put',
      data: params,
    })
  },

  /**
   * 更改字典类型状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/dictType/changeStatus',
      method: 'put',
      data,
    })
  },
}

export const dict = {
  /**
   * 快捷查询字典
   * @param {string} code - 字典编码
   * @returns {Promise<ResOptions<DictItem[]>>} 返回指定编码的字典数据列表
   */
  getDict(code) {
    return request({
      url: `system/dataDict/list?code=${code}`,
      method: 'get',
    })
  },

  /**
   * 快捷查询多个字典
   * @param {string[]} codes - 字典编码数组
   * @returns {Promise<ResOptions>} 返回多个字典数据
   */
  getDicts(codes) {
    return request({
      url: `system/dataDict/lists?codes=${codes.join(',')}`,
      method: 'get',
    })
  },

  /**
   * 获取字典数据分页列表
   * @returns {Promise<BasicFetchResult<DictItem>>} 返回分页数据列表，包含字典数据项
   */
  getPageList(params = {}) {
    return request({
      url: 'system/dataDict/index',
      method: 'get',
      params,
    })
  },

  /**
   * 从回收站获取字典数据
   * @returns {Promise<BasicFetchResult<DictItem>>} 返回分页数据列表，包含回收站中的字典数据项
   */
  getRecyclePageList(params = {}) {
    return request({
      url: 'system/dataDict/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 添加字典数据
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的字典数据ID
   */
  saveDictData(data = {}) {
    return request({
      url: 'system/dataDict/save',
      method: 'post',
      data,
    })
  },

  /**
   * 删除字典数据到回收站
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletesDictData(data) {
    return request({
      url: 'system/dataDict/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 恢复字典数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverysDictData(data) {
    return request({
      url: 'system/dataDict/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除字典数据
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletesDictData(data) {
    return request({
      url: 'system/dataDict/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新字典数据
   * @param {number} id 字典数据ID
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  updateDictData(id, data = {}) {
    return request({
      url: `system/dataDict/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 清空缓存
   * @returns {Promise<ResOptions>} 返回清空缓存操作结果
   */
  clearCache() {
    return request({
      url: 'system/dataDict/clearCache',
      method: 'post',
    })
  },

  /**
   * 数字运算操作
   * @returns {Promise<ResOptions>} 返回运算操作结果
   */
  numberOperation(data = {}) {
    return request({
      url: 'system/dataDict/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 更改字典状态
   * @returns {Promise<ResOptions>} 返回状态修改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'system/dataDict/changeStatus',
      method: 'put',
      data,
    })
  },
}
