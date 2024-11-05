import { request } from '@/libs/request'

export interface StaByPlatformParams {
  dateMonth?: string
  platform?: string[]
}

export function getNewVipSta(params: StaByPlatformParams) {
  return request.get({
    url: 'order/sta/getNewVipSta',
    params,
  })
}

export function getRenewalSta(params: StaByPlatformParams) {
  return request.get({
    url: 'order/sta/getRenewalSta',
    params,
  })
}

export function getRefundSta(params: StaByPlatformParams) {
  return request.get({
    url: 'order/sta/getRefundSta',
    params,
  })
}
