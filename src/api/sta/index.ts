import { request } from '@/libs/request'

export function courseHits(params = {}) {
  return request.get({
    url: 'sta/hits/course',
    params,
  })
}
export function courseHitsDetail({ id }) {
  return request.get({
    url: `sta/hits/course/${id}`,
  })
}
export function periodHits(params = {}) {
  return request.get({
    url: 'sta/hits/period',
    params,
  })
}
export function courseRecord(params = {}) {
  return request.get({
    url: 'sta/courseRecord',
    params,
  })
}
export function hasCourseRecord(params = {}) {
  return request.get({
    url: 'sta/hasCourseRecord',
    params,
  })
}
export function orderAdd(params = {}) {
  return request.get({
    url: 'sta/orderAdd',
    params,
  })
}
export function orderRenew(params = {}) {
  return request.get({
    url: 'sta/orderRenew',
    params,
  })
}
export function orderRefund(params = {}) {
  return request.get({
    url: 'sta/orderRefund',
    params,
  })
}
export function orderSummarySum(params = {}) {
  return request.get({
    url: 'sta/orderSummarySum',
    params,
  })
}

export interface StaDailyHitsItem {
  h5_hits: number
  hits: number
}
export interface StaDailyHitsRes {
  day: StaDailyHitsItem
  month: StaDailyHitsItem
}
export function getDailyHits(params = {}) {
  return request.get<StaDailyHitsRes>({
    url: 'sta/daily/getDailyHits',
    params,
  })
}

export interface AccessLogModRes {
  page: string
  device: number
  count: number
}
export function getAccessLogMod(params = {}) {
  return request.get<AccessLogModRes[]>({
    url: 'sta/access/getAccessLogMod',
    params,
  })
}
export interface AccessLogTotalRes {
  count: number
}
export function getAccessLogTotal(params = {}) {
  return request.get<AccessLogTotalRes>({
    url: 'sta/access/getAccessLogTotal',
    params,
  })
}

export function getUsersTotal(params = {}) {
  return request.get<{ count: number }>({
    url: 'sta/users/total',
    params,
  })
}
