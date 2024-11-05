import { request } from '@/libs/request'

export function orderList(params = {}) {
  return request.get({
    url: 'order/audit/orderList',
    params,
  })
}

export function orderAudit(params: { ids: number[], pay_states: 7 | 9, cause_text?: string }) {
  return request.post({
    url: 'order/audit/auditOrder',
    params,
  })
}

export function renewList(params = {}) {
  return request.get({
    url: 'order/audit/renewList',
    params,
  })
}

export function auditRenew(params: { ids: number[], audit_status: 0 | 2, cause_text?: string }) {
  return request.post({
    url: 'order/audit/auditRenew',
    params,
  })
}
