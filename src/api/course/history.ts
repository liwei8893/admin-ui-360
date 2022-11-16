import { request } from '@/utils/request'

export const getHistoryList = (params = {}) => request({
  url: 'course/history/index',
  method: 'get',
  params,
})
