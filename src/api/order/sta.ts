import { request } from '@/utils/request.js'

export interface StaByPlatformParams {
  dateMonth?: string
  platform?: string[]
}

export const getStaByPlatform = (params: StaByPlatformParams) => request({
  url: 'order/sta/getStaByPlatform',
  method: 'get',
  params,
})
