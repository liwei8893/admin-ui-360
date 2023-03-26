import { request } from '@/libs/request'

export interface ArealDistributionItem {
  name: string
  value: number
}
export const getArealDistribution = () => request.get<ArealDistributionItem[]>({
  url: 'users/sta/getArealDistribution',
})
