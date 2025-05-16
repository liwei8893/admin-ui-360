import type { BasicFetchResult } from '@/types/request.ts'

export interface CrmShopCourse {
  teacher_name: string
  course_name: string
  course_time: string
}
export interface CrmShopItem {
  id: number
  shop_name: string
  category_id: number
  price: number
  description: string
  status: number
  created_at: string
  updated_at: string
  course?: CrmShopCourse[]
}
export function list() {
  return useHttp.Get<ResOptions<CrmShopItem[]>>('crm/shop/list')
}
export function getList(params?: Partial<CrmShopItem>) {
  return useHttp.Get<ResOptions<BasicFetchResult<CrmShopItem>>>('crm/shop/index', { params })
}

/**
 * 添加商品管理
 */
export function save(data: Partial<CrmShopItem>) {
  return useHttp.Post('crm/shop/save', data)
}

/**
 * 更新商品管理数据
 */
export function update(id: number, data: Partial<CrmShopItem>) {
  return useHttp.Put(`crm/shop/update/${id}`, data)
}

/**
 * 读取商品管理
 */
export function read(id: number) {
  return useHttp.Get<ResOptions>(`crm/shop/read/${id}`)
}

/**
 * 将商品管理删除，有软删除则移动到回收站
 */
export function deletes(data: { ids: number[] }) {
  return useHttp.Delete('crm/shop/delete', data)
}
