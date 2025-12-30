export interface ArealDistributionItem {
  id: number
  name: string
  value: number
}

export function getArealDistribution(params: { parent_id?: number }) {
  return useHttp.Get<ResOptions<ArealDistributionItem[]>>('users/sta/getArealDistribution', { params })
}
