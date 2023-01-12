import { request } from '@/libs/request'

export const orderList = (params = {}) => request.get({
  url: 'order/audit/orderList',
  params,
})
