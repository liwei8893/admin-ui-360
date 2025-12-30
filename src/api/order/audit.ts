export function orderList(params = {}) {
  return useHttp.Get<ResOptions<Recordable[]>>('order/audit/orderList', { params })
}

export function orderAudit(params: { ids: number[], pay_states: 7 | 9, cause_text?: string }) {
  return useHttp.Post<ResOptions>('order/audit/auditOrder', params)
}

export function renewList(params = {}) {
  return useHttp.Get<ResOptions<Recordable[]>>('order/audit/renewList', { params })
}

export function auditRenew(params: { ids: number[], audit_status: 0 | 2, cause_text?: string }) {
  return useHttp.Post<ResOptions>('order/audit/auditRenew', params)
}
