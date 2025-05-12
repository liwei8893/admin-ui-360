import { request } from '@/libs/request'

/**
 * 商户配置 API JS
 */
export function getSelect(params = {}) {
  return request.get({
    url: 'pay/config/getSelect',
    params,
  })
}
/**
 * 获取商户配置分页列表
 * @returns
 */
export function getList(params = {}) {
  return request.get({
    url: 'pay/config/index',
    params,
  })
}

/**
 * 添加商户配置
 * @returns
 */
export function save(data = {}) {
  return request.post({
    url: 'pay/config/save',
    data,
  })
}

/**
 * 更新商户配置数据
 * @returns
 */
export function update(id, data = {}) {
  return request.put({
    url: `pay/config/update/${id}`,
    data,
  })
}

/**
 * 读取商户配置
 * @returns
 */
export function read(data = {}) {
  return request.get({
    url: 'pay/config/read',
    data,
  })
}

/**
 * 将商户配置删除，有软删除则移动到回收站
 * @returns
 */
export function deletes(data) {
  return request.delete({
    url: 'pay/config/delete',
    data,
  })
}

/**
 * 从回收站获取商户配置数据列表
 * @returns
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'pay/config/recycle',
    params,
  })
}

/**
 * 恢复商户配置数据
 * @returns
 */
export function recoverys(data) {
  return request.put({
    url: 'pay/config/recovery',
    data,
  })
}

/**
 * 真实删除商户配置
 * @returns
 */
export function realDeletes(data) {
  return request.delete({
    url: 'pay/config/realDelete',
    data,
  })
}
