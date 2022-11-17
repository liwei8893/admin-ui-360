<template>
  <div>
    <a-table
      :columns="columns" :data="data" :loading="loading" :pagination="false" stripe
      :bordered="{ cell: true }" :scroll="{ x: '100%', y: '100%' }"
    />
  </div>
</template>

<script lang="ts" setup>
import { useDictStore } from '@/store'
import { isMobile } from '@/utils'
import { StaTimeClassEnum } from '@/enums/staEnum'

const { loading = true, data = [], platform = [] } = defineProps<{
  data: any[]
  loading: boolean
  platform: string[]
}>()
const dictStore = useDictStore()
const columns = ref()
watch(() => platform, () => {
  columns.value = [
    {
      title: '日期',
      dataIndex: 'date',
      align: 'center',
      fixed: isMobile ? '' : 'left',
      width: 120,
    },
    ...dictStore.getPlatformDict.filter(item => platform.includes(item.key)).map((item) => {
      return {
        title: item.title,
        dataIndex: item.key,
        children: [
          {
            title: StaTimeClassEnum.d1,
            dataIndex: `${item.key}.d1`,
            align: 'center',
            width: 70,
          },
          {
            title: StaTimeClassEnum.d2,
            dataIndex: `${item.key}.d2`,
            align: 'center',
            width: 70,
          },
          {
            title: StaTimeClassEnum.d3,
            dataIndex: `${item.key}.d3`,
            align: 'center',
            width: 70,
          },
          {
            title: StaTimeClassEnum.d4,
            dataIndex: `${item.key}.d4`,
            align: 'center',
            width: 70,
          },
        ],
      }
    }),
    {
      title: '合计',
      dataIndex: 'sum',
      align: 'center',
      fixed: isMobile ? '' : 'right',
      width: 110,
    },
  ]
})
</script>

<script lang="ts">
export default { name: 'RenewalStaTable' }
</script>

<style scoped>

</style>
