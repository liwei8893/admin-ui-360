import { request } from '@/libs/request'

export interface ArealDistributionItem {
  id: number
  name: string
  value: number
}
export function getArealDistribution(params: { parent_id?: number }) {
  return request.get<ArealDistributionItem[]>({
    params,
    url: 'users/sta/getArealDistribution',
  })
}
