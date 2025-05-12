import { request } from '@/libs/request'

/**
 * 公众号配置 API JS
 */
export function getSelect(params = {}) {
  return request.get({
    url: 'pay/auth/getSelect',
    params,
  })
}
/**
 * 获取公众号配置分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/auth/index',
    params,
  })
}

/**
 * 添加公众号配置
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/auth/save',
    data,
  })
}

/**
 * 更新公众号配置数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/auth/update/${id}`,
    data,
  })
}

/**
 * 读取公众号配置
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/auth/read',
    data,
  })
}

/**
 * 将公众号配置删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/auth/delete',
    data,
  })
}

/**
 * 从回收站获取公众号配置数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/auth/recycle',
    params,
  })
}

/**
 * 恢复公众号配置数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/auth/recovery',
    data,
  })
}

/**
 * 真实删除公众号配置
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/auth/realDelete',
    data,
  })
}
