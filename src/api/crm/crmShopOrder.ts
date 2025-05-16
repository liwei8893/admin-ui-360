import type { CrmShopCourse } from '@/api/crm/crmShop.ts'
import type { ResOptions } from '@/composables/useHttp.ts'
import type { BasicFetchResult, BasicPageParams } from '@/types/request.ts'
import { useHttp } from '@/composables/useHttp.ts'

export interface ShopOrderItem {
  id: number // 订单 ID，自增主键
  user_id: number // 关联用户
  shop_id: number // 商品 ID，关联商品表
  order_number: string // 订单编号，唯一标识
  amount: number // 订单金额
  order_status: number // 订单状态1:未支付 2:已支付 3:已取消 4:已删除 5:退款中 6:已退款 7:已完成 8:待审核 9:审核拒绝
  task_type: number // 任务类型
  address_id: number // 地址信息 ID，关联用户地址表
  logistics_company: string // 物流公司
  tracking_number: string // 物流单号
  order_note?: string // 订单备注
  audit_comment?: string // 审批意见
  course?: CrmShopCourse[]
  created_by: number // 创建人 ID，关联用户表
  created_at: string // 订单创建时间
  updated_at: string // 订单信息更新时间
  deleted_at?: string // 订单删除时间
}
export type CrmShopOrderGetListParams = Partial<ShopOrderItem> & BasicPageParams & Recordable
export function getList(params?: CrmShopOrderGetListParams) {
  return useHttp.Get<ResOptions<BasicFetchResult<ShopOrderItem>>>('crm/shopOrder/index', { params })
}

export function save(data = {}) {
  return useHttp.Post('crm/shopOrder/save', data)
}

export function update(id: number, data = {}) {
  return useHttp.Put(`crm/shopOrder/update/${id}`, data)
}

// 新增转换：原 request.get 改为 useHttp.Get
export function read(params = {}) {
  return useHttp.Get<ShopOrderItem>('crm/shopOrder/read', { params })
}

export function deletes(data) {
  return useHttp.Delete('crm/shopOrder/delete', data)
}

export function audit(id: number, data: Pick<ShopOrderItem, 'order_status' | 'audit_comment'>) {
  return useHttp.Post(`crm/shopOrder/audit/${id}`, data)
}
