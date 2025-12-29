import { request } from '@/libs/request'

/**
 * 订单统计 API
 */

/**
 * 订单统计查询参数
 */
export interface StaByPlatformParams {
  /** 月份日期，格式：YYYY-MM */
  dateMonth?: string
  /** 平台列表 */
  platform?: string[]
}

/**
 * 获取新增VIP统计
 * @param params - 查询参数
 * @returns {Promise<ResOptions>} 返回新增VIP统计数据
 */
export function getNewVipSta(params: StaByPlatformParams) {
  return request.get({
    url: 'order/sta/getNewVipSta',
    params,
  })
}

/**
 * 获取续费统计
 * @param params - 查询参数
 * @returns {Promise<ResOptions>} 返回续费统计数据
 */
export function getRenewalSta(params: StaByPlatformParams) {
  return request.get({
    url: 'order/sta/getRenewalSta',
    params,
  })
}

/**
 * 获取退款统计
 * @param params - 查询参数
 * @returns {Promise<ResOptions>} 返回退款统计数据
 */
export function getRefundSta(params: StaByPlatformParams) {
  return request.get({
    url: 'order/sta/getRefundSta',
    params,
  })
}
