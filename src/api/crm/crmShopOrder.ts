import { request } from '@/libs/request'

export interface ShopOrderItem {
  id: number // 订单 ID，自增主键
  user_id: number // 关联用户
  shop_id: number // 商品 ID，关联商品表
  order_number: string // 订单编号，唯一标识
  amount: number // 订单金额
  order_status: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 // 订单状态1:未支付 2:已支付 3:已取消 4:已删除 5:退款中 6:已退款 7:已完成 8:待审核 9:审核拒绝
  order_type: 1 | 2 // 订单类型，1 - 虚拟订单，2 - 实体订单
  address_id: number // 地址信息 ID，关联用户地址表
  logistics_company: string // 物流公司
  tracking_number: string // 物流单号
  order_note?: string // 订单备注
  created_by: number // 创建人 ID，关联用户表
  created_at: string // 订单创建时间
  updated_at: string // 订单信息更新时间
  deleted_at?: string // 订单删除时间
}

export function getList(params = {}) {
  return request.get({
    url: 'crm/shopOrder/index',
    params,
  })
}

export function save(data = {}) {
  return request.post({
    url: 'crm/shopOrder/save',
    data,
  })
}

export function update(id, data = {}) {
  return request.put({
    url: `crm/shopOrder/update/${id}`,
    data,
  })
}

export function read(data = {}) {
  return request.get({
    url: 'crm/shopOrder/read',
    data,
  })
}

export function deletes(data) {
  return request.delete({
    url: 'crm/shopOrder/delete',
    data,
  })
}
