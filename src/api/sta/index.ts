import { request } from '@/libs/request'

export const courseRecord = (params = {}) => request.get({
  url: 'sta/courseRecord',
  params,
})
export const hasCourseRecord = (params = {}) => request.get({
  url: 'sta/hasCourseRecord',
  params,
})
export const orderAdd = (params = {}) => request.get({
  url: 'sta/orderAdd',
  params,
})
export const orderRenew = (params = {}) => request.get({
  url: 'sta/orderRenew',
  params,
})
export const orderRefund = (params = {}) => request.get({
  url: 'sta/orderRefund',
  params,
})
