import { request } from '@/libs/request'

/**
 * 电商卡券 API
 */

/**
 * 获取电商卡券分页列表
 * @returns {Promise<BasicFetchResult<CommerceCardItem>>} 返回分页数据列表，包含电商卡券数据项
 */
export function getList(params = {}) {
  return request.get({
    url: 'commerce/card/index',
    params,
  })
}

/**
 * 添加电商卡券
 * @returns {Promise<ResOptions>} 返回创建结果，包含新创建的电商卡券数据ID
 */
export function save(data = {}) {
  return request.post({
    url: 'commerce/card/save',
    data,
  })
}

/**
 * 生成电商卡券
 * @returns {Promise<ResOptions<{ card_id: number }[]>>} 返回生成的卡券ID列表
 */
export function generateCard(data = {}) {
  return request.post<{ card_id: number }[]>({
    url: 'commerce/card/generateCard',
    data,
  })
}

/**
 * 更新电商卡券数据
 * @returns {Promise<ResOptions>} 返回更新操作结果
 */
export function update(id, data = {}) {
  return request.put({
    url: `commerce/card/update/${id}`,
    data,
  })
}

/**
 * 读取电商卡券
 * @returns {Promise<ResOptions<CommerceCardItem>>} 返回指定的电商卡券数据
 */
export function read(data = {}) {
  return request.get({
    url: 'commerce/card/read',
    data,
  })
}

/**
 * 从回收站获取电商卡券数据列表
 * @returns {Promise<ResOptions<CommerceCardItem[]>>} 返回回收站中的电商卡券数据列表
 */
export function getRecycleList(params = {}) {
  return request.get({
    url: 'commerce/card/recycle',
    params,
  })
}

/**
 * 恢复电商卡券数据
 * @returns {Promise<ResOptions>} 返回恢复操作结果
 */
export function recoverys(data) {
  return request.put({
    url: 'commerce/card/recovery',
    data,
  })
}

/**
 * 真实删除电商卡券
 * @returns {Promise<ResOptions>} 返回真实删除操作结果
 */
export function realDeletes(data) {
  return request.delete({
    url: 'commerce/card/realDelete',
    data,
  })
}

/**
 * 导入电商卡券数据
 * @returns {Promise<ResOptions>} 返回导入操作结果
 */
export function importExcel(data = {}) {
  return request.post({
    url: 'commerce/card/import',
    data,
  })
}

/**
 * 下载电商卡券导入模板
 * @returns {Promise<Blob>} 返回模板文件blob
 */
export function downloadTemplate() {
  return request.post({
    url: 'commerce/card/downloadTemplate',
    responseType: 'blob',
  })
}

/**
 * 导出电商卡券数据
 * @returns {Promise<Blob>} 返回导出文件blob
 */
export function exportExcel(params = {}) {
  return request.post({
    url: 'commerce/card/export',
    responseType: 'blob',
    params,
  })
}

/**
 * 删除电商卡券
 * @returns {Promise<ResOptions>} 返回删除操作结果
 */
export function deletes(data) {
  return request.delete({
    url: 'commerce/card/delete',
    data,
  })
}
