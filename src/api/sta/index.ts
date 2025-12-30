export interface DailyListItem {
  id: number
  date: string
  hits: number
  h5_hits: number
  add_user: number
  total_user: number
}

export interface AccessLogModRes {
  page: string
  device: number
  count: number
}

export interface AccessLogTotalRes {
  count: number
}

export function courseHits(params = {}) {
  return useHttp.Get<ResOptions<number>>('sta/hits/course', { params })
}

export function courseHitsDetail(id: { id: number }) {
  return useHttp.Get<ResOptions>(`sta/hits/course/${id.id}`)
}

export function periodHits(params = {}) {
  return useHttp.Get<ResOptions<number>>('sta/hits/period', { params })
}

export function courseRecord(params = {}) {
  return useHttp.Get<ResOptions>('sta/courseRecord', { params })
}

export function hasCourseRecord(params = {}) {
  return useHttp.Get<ResOptions<boolean>>('sta/hasCourseRecord', { params })
}

export function orderAdd(params = {}) {
  return useHttp.Get<ResOptions<number>>('sta/orderAdd', { params })
}

export function orderRenew(params = {}) {
  return useHttp.Get<ResOptions<number>>('sta/orderRenew', { params })
}

export function orderRefund(params = {}) {
  return useHttp.Get<ResOptions<number>>('sta/orderRefund', { params })
}

export function orderSummarySum(params = {}) {
  return useHttp.Get<ResOptions>('sta/orderSummarySum', { params })
}

export function getDailyList(params = {}) {
  return useHttp.Get<ResOptions<DailyListItem[]>>('sta/daily/getList', { params })
}

export function getAccessLogMod(params = {}) {
  return useHttp.Get<ResOptions<AccessLogModRes[]>>('sta/access/getAccessLogMod', { params })
}

export function getAccessLogTotal(params = {}) {
  return useHttp.Get<ResOptions<AccessLogTotalRes>>('sta/access/getAccessLogTotal', { params })
}

export function getUsersTotal(params = {}) {
  return useHttp.Get<ResOptions<{ count: number }>>('sta/users/total', { params })
}

export function quesCount(params = {}) {
  return useHttp.Get<ResOptions>('sta/quesCount', { params })
}

export function renewEarlyWarning(params = {}) {
  return useHttp.Get<ResOptions>('sta/renewEarlyWarning', { params })
}
