import { request } from '@/libs/request'

/**
 * 订单审核 API
 */

/**
 * 获取待审核订单列表
 * @param params - 查询参数
 * @returns {Promise<ResOptions<OrderAuditItem[]>>} 返回待审核订单列表
 */
export function orderList(params = {}) {
  return request.get({
    url: 'order/audit/orderList',
    params,
  })
}

/**
 * 审核订单
 * @param {object} params
 * @param params.ids - 要审核的订单ID数组
 * @param params.pay_states - 审核状态，7为通过，9为拒绝
 * @param params.cause_text - 拒绝原因（可选）
 * @returns {Promise<ResOptions>} 返回审核操作结果
 */
export function orderAudit(params: { ids: number[], pay_states: 7 | 9, cause_text?: string }): Promise<ResOptions> {
  return request.post({
    url: 'order/audit/auditOrder',
    params,
  })
}

/**
 * 获取待审核续费列表
 * @param params - 查询参数
 * @returns {Promise<ResOptions<OrderAuditRenewItem[]>>} 返回待审核续费列表
 */
export function renewList(params = {}) {
  return request.get({
    url: 'order/audit/renewList',
    params,
  })
}

/**
 * 审核续费
 * @param params.ids - 要审核的续费ID数组
 * @param params.audit_status - 审核状态，0为通过，2为拒绝
 * @param params.cause_text - 拒绝原因（可选）
 * @returns {Promise<ResOptions>} 返回审核操作结果
 */
export function auditRenew(params: { ids: number[], audit_status: 0 | 2, cause_text?: string }) {
  return request.post({
    url: 'order/audit/auditRenew',
    params,
  })
}
