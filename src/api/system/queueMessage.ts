import { request } from '@/utils/request'

/**
 * 队列消息 API
 */

export default {

  /**
   * 获取接收消息列表
   * @returns {Promise<BasicFetchResult<QueueMessageItem>>} 返回分页数据列表，包含接收消息数据项
   */
  getReceiveList(params = {}) {
    return request({
      url: 'system/queueMessage/receiveList',
      method: 'get',
      params,
    })
  },

  /**
   * 获取发送消息列表
   * @returns {Promise<BasicFetchResult<QueueMessageItem>>} 返回分页数据列表，包含发送消息数据项
   */
  getSendList(params = {}) {
    return request({
      url: 'system/queueMessage/sendList',
      method: 'get',
      params,
    })
  },

  /**
   * 获取接收人列表
   * @returns {Promise<ResOptions>} 返回可接收消息的用户列表
   */
  getReceiveUser(params = {}) {
    return request({
      url: 'system/queueMessage/getReceiveUser',
      method: 'get',
      params,
    })
  },

  /**
   * 删除消息
   * @returns {Promise<ResOptions>} 返回删除操作结果
   */
  deletes(data = {}) {
    return request({
      url: 'system/queueMessage/deletes',
      method: 'delete',
      data,
    })
  },

  /**
   * 更新读取状态
   * @returns {Promise<ResOptions>} 返回更新操作结果
   */
  updateReadStatus(data = {}) {
    return request({
      url: 'system/queueMessage/updateReadStatus',
      method: 'put',
      data,
    })
  },

  /**
   * 发私信
   * @returns {Promise<ResOptions>} 返回发送结果
   */
  sendPrivateMessage(data = {}) {
    return request({
      url: 'system/queueMessage/sendPrivateMessage',
      method: 'post',
      data,
    })
  },
}
