import { request } from '@/libs/request'

export const orderList = (params = {}) => request.get({
  url: 'order/audit/orderList',
  params,
})

export const orderAudit = (params: { ids: number[];pay_states: 7 | 9;cause_text?: string }) => request.post({
  url: 'order/audit/orderAudit',
  params,
})

export const renewList = (params = {}) => request.get({
  url: 'order/audit/renewList',
  params,
})

export const auditRenew = (params: { ids: number[];audit_status: 0 | 2;cause_text?: string }) => request.post({
  url: 'order/audit/auditRenew',
  params,
})
