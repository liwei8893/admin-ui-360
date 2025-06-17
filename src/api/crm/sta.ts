interface CrmStaDateRange {
  startDate: string
  endDate: string
}
export interface BriefingBoardModel {
  newCustomerNum: number
  totalCustomerNum: number
  followUpNum: number
  renewalNum: number
  orderAmount: string
}
export function getBriefingBoard(params: CrmStaDateRange) {
  return useHttp.Get<ResOptions<BriefingBoardModel>>('crm/sta/getBriefingBoard', { params })
}

export interface FollowUpNumByDate {
  date: string
  count: number
}
export function getFollowUpNumByDate(params: CrmStaDateRange) {
  return useHttp.Get<ResOptions<FollowUpNumByDate[]>>('crm/sta/getFollowUpNumByDate', { params })
}

export function getConversionStaByPersonal(params: any) {
  return useHttp.Get<ResOptions>('crm/sta/getConversionStaByPersonal', { params })
}

export function getConversionStaByGroup(params: any) {
  return useHttp.Get<ResOptions>('crm/sta/getConversionStaByGroup', { params })
}
export function getConversionStaByPlatform(params: any) {
  return useHttp.Get<ResOptions>('crm/sta/getConversionStaByPlatform', { params })
}

export function getConversionStaByCallDuration(params: any) {
  return useHttp.Get<ResOptions>('crm/sta/getConversionStaByCallDuration', { params })
}
