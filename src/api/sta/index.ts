import { request } from '@/libs/request'

export function courseHits(params = {}) {
  return request.get({
    url: 'sta/courseHits',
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
