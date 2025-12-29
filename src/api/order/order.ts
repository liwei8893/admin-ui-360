import { request } from '@/utils/request'

/**
 * 订单管理 API
 */

export default {
  /**
   * 异动转人
   * @param data - 转人数据
   * @returns {Promise<ResOptions>} 返回异动转人操作结果
   */
  changeOrderToUser(data) {
    return request({ url: 'order/changeOrderToUser', method: 'post', data })
  },
  /**
   * 异动退费
   * @param data - 退费数据
   * @returns {Promise<ResOptions>} 返回异动退费操作结果
   */
  changeOrderToRefund(data) {
    return request({ url: 'order/changeOrderToRefund', method: 'post', data })
  },
  /**
   * 批量异动退费
   * @param data - 批量退费数据
   * @returns {Promise<ResOptions>} 返回批量退费操作结果
   */
  batchChangeOrderToRefund(data) {
    return request({ url: 'order/batchChangeOrderToRefund', method: 'post', data })
  },
  /**
   * 异动转班
   * @param data - 转班数据
   * @returns {Promise<ResOptions>} 返回异动转班操作结果
   */
  changeOrderToCourse(data) {
    return request({ url: 'order/changeOrderToCourse', method: 'post', data })
  },
  /**
   * 恢复订单状态为正常
   * @param data - 恢复数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  changeOrderToNormal(data) {
    return request({ url: 'order/changeOrderToNormal', method: 'post', data })
  },
  /**
   * 暂停订单
   * @param data - 暂停数据
   * @returns {Promise<ResOptions>} 返回暂停操作结果
   */
  changeOrderToPause(data) {
    return request({ url: 'order/changeOrderToPause', method: 'post', data })
  },
  /**
   * 删除订单
   * @param data - 删除数据
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  changeOrderToDelete(data) {
    return request({ url: 'order/changeOrderToDelete', method: 'post', data })
  },
  /**
   * 编辑订单
   * @param data - 订单数据
   * @returns {Promise<ResOptions>} 返回编辑操作结果
   */
  editOrder(data) {
    return request({ url: 'order/editOrder', method: 'post', data })
  },
  /**
   * 编辑续费
   * @param data - 续费数据
   * @returns {Promise<ResOptions>} 返回编辑续费操作结果
   */
  editRenew(data) {
    return request({ url: 'order/editRenew', method: 'post', data })
  },
  /**
   * 删除续费
   * @param data - 续费数据
   * @returns {Promise<ResOptions>} 返回删除续费操作结果
   */
  deleteRenew(data) {
    return request({ url: 'order/deleteRenew', method: 'delete', data })
  },
  /**
   * 修改有效期
   * @param data - 修改数据
   * @returns {Promise<ResOptions>} 返回修改有效期操作结果
   */
  changeEndDate(data) {
    return request({ url: 'order/changeEndDate', method: 'post', data })
  },
  /**
   * 获取订单管理分页列表
   * @returns {Promise<BasicFetchResult<OrderListItem>>} 返回分页数据列表，包含订单管理数据项
   */
  getList(params = {}) {
    return request({
      url: 'order/list/index',
      method: 'get',
      params,
    })
  },

  /**
   * 添加订单管理
   * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的订单管理数据ID
   */
  save(data = {}) {
    return request({
      url: 'order/list/save',
      method: 'post',
      data,
    })
  },

  /**
   * 更新订单管理数据
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  update(id, data = {}) {
    return request({
      url: `order/list/update/${id}`,
      method: 'put',
      data,
    })
  },

  /**
   * 读取订单管理
   * @returns {Promise<ResOptions<OrderListItem>>} 返回指定的订单管理数据
   */
  read(data = {}) {
    return request({
      url: 'order/list/read',
      method: 'get',
      data,
    })
  },

  /**
   * 删除订单管理
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data) {
    return request({
      url: 'order/list/delete',
      method: 'delete',
      data,
    })
  },

  /**
   * 从回收站获取订单管理数据列表
   * @returns {Promise<ResOptions<OrderListItem[]>>} 返回回收站中的订单管理数据列表
   */
  getRecycleList(params = {}) {
    return request({
      url: 'order/list/recycle',
      method: 'get',
      params,
    })
  },

  /**
   * 恢复订单管理数据
   * @returns {Promise<ResOptions>} 返回恢复操作结果
   */
  recoverys(data) {
    return request({
      url: 'order/list/recovery',
      method: 'put',
      data,
    })
  },

  /**
   * 真实删除订单管理
   * @returns {Promise<ResOptions>} 返回真实删除操作结果
   */
  realDeletes(data) {
    return request({
      url: 'order/list/realDelete',
      method: 'delete',
      data,
    })
  },

  /**
   * 更改订单管理数据状态
   * @returns {Promise<ResOptions>} 返回状态更改操作结果
   */
  changeStatus(data = {}) {
    return request({
      url: 'order/list/changeStatus',
      method: 'put',
      data,
    })
  },

  /**
   * 修改订单管理数值数据，自增自减
   * @returns {Promise<ResOptions>} 返回数值操作结果
   */
  numberOperation(data = {}) {
    return request({
      url: 'order/list/numberOperation',
      method: 'put',
      data,
    })
  },

  /**
   * 订单管理导出
   * @returns {Promise<Blob>} 返回导出的Excel文件blob
   */
  exportExcel(params = {}) {
    return request({
      url: 'order/list/export',
      method: 'post',
      responseType: 'blob',
      params,
    })
  },
}
