import { request } from '@/utils/request'

export interface StaByPlatformParams {
  dateMonth?: string
  platform?: string[]
}

export const getNewVipSta = (params: StaByPlatformParams) => request({
  url: 'order/sta/getNewVipSta',
  method: 'get',
  params,
})

export const getRenewalSta = (params: StaByPlatformParams) => request({
  url: 'order/sta/getRenewalSta',
  method: 'get',
  params,
})

export const getRefundSta = (params: StaByPlatformParams) => request({
  url: 'order/sta/getRefundSta',
  method: 'get',
  params,
})
