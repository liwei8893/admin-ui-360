import { request } from '@/libs/request'

/**
 * 微信消息 API
 */

/**
 * 获取微信消息分页列表
 * @returns {Promise<BasicFetchResult<OperationWxMsgItem>>} 返回分页数据列表，包含微信消息数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'operation/wxMsg/index',
    params,
  })
}

/**
 * 添加微信消息
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的微信消息数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'operation/wxMsg/save',
    data,
  })
}

/**
 * 更新微信消息数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `operation/wxMsg/update/${id}`,
    data,
  })
}

/**
 * 读取微信消息
 * @returns {Promise<ResOptions<OperationWxMsgItem>>} 返回指定的微信消息数据
 */
export function read(data = {}) {
  return request.get({
    url: 'operation/wxMsg/read',
    data,
  })
}

/**
 * 删除微信消息
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'operation/wxMsg/delete',
    data,
  })
}
