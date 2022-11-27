import { request } from '@/libs/request'

export interface StaByPlatformParams {
  dateMonth?: string
  platform?: string[]
}

export const getNewVipSta = (params: StaByPlatformParams) => request.get({
  url: 'order/sta/getNewVipSta',
  params,
})

export const getRenewalSta = (params: StaByPlatformParams) => request.get({
  url: 'order/sta/getRenewalSta',
  params,
})

export const getRefundSta = (params: StaByPlatformParams) => request.get({
  url: 'order/sta/getRefundSta',
  params,
})
