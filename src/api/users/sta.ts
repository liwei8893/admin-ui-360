import { request } from '@/libs/request'

/**
 * 用户统计 API
 */

export interface ArealDistributionItem {
  id: number
  name: string
  value: number
}

/**
 * 获取用户地区分布
 * @param {object} params 查询参数
 * @returns {Promise<ResOptions<ArealDistributionItem[]>>} 返回地区分布数据
 */
export function getArealDistribution(params: { parent_id?: number }) {
  return request.get<ArealDistributionItem[]>({
    params,
    url: 'users/sta/getArealDistribution',
  })
}
