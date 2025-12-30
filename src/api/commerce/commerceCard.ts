import type { BasicFetchResult } from '@/types/request'

/**
 * 电商卡券 API
 */

/**
 * 获取电商卡券分页列表
 */
export function getList(params = {}) {
  return useHttp.Get<ResOptions<BasicFetchResult<Recordable>>>('commerce/card/index', { params })
}

/**
 * 添加电商卡券
 */
export function save(data = {}) {
  return useHttp.Post<ResOptions>('commerce/card/save', data)
}

/**
 * 生成电商卡券
 */
export function generateCard(data = {}) {
  return useHttp.Post<ResOptions<{ card_id: number }[]>>('commerce/card/generateCard', data)
}

/**
 * 更新电商卡券数据
 */
export function update(id: any, data = {}) {
  return useHttp.Put<ResOptions>(`commerce/card/update/${id}`, data)
}

/**
 * 读取电商卡券
 */
export function read(data = {}) {
  return useHttp.Get<ResOptions<Recordable>>('commerce/card/read', { params: data })
}

/**
 * 从回收站获取电商卡券数据列表
 */
export function getRecycleList(params = {}) {
  return useHttp.Get<ResOptions<Recordable[]>>('commerce/card/recycle', { params })
}

/**
 * 恢复电商卡券数据
 */
export function recoverys(data: { ids: number[] }) {
  return useHttp.Put<ResOptions>('commerce/card/recovery', data)
}

/**
 * 真实删除电商卡券
 */
export function realDeletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('commerce/card/realDelete', data)
}

/**
 * 导入电商卡券数据
 */
export function importExcel(data = {}) {
  return useHttp.Post<ResOptions>('commerce/card/import', data)
}
/**
 * 删除电商卡券（软删除）
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete<ResOptions>('commerce/card/delete', data)
}
