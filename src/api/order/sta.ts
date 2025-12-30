export interface StaByPlatformParams {
  dateMonth?: string
  platform?: string[]
}

export function getNewVipSta(params: StaByPlatformParams) {
  return useHttp.Get<ResOptions>('order/sta/getNewVipSta', { params })
}

export function getRenewalSta(params: StaByPlatformParams) {
  return useHttp.Get<ResOptions>('order/sta/getRenewalSta', { params })
}

export function getRefundSta(params: StaByPlatformParams) {
  return useHttp.Get<ResOptions>('order/sta/getRefundSta', { params })
}
