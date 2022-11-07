<script lang="ts" setup>
import { useDictStore } from '@/store'
import { isMobile } from '@/utils'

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
            title: '1年',
            dataIndex: `${item.key}.d1`,
            align: 'center',
            width: 70,
          },
          {
            title: '2年',
            dataIndex: `${item.key}.d2`,
            align: 'center',
            width: 70,
          },
          {
            title: '3年',
            dataIndex: `${item.key}.d3`,
            align: 'center',
            width: 70,
          },
          {
            title: '以上',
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
export default { name: 'NewVipStaTable' }
</script>

<template>
  <div>
    <a-table
      :columns="columns" :data="data" :loading="loading" :pagination="false"
      :bordered="{ cell: true }"
    />
  </div>
</template>

<style scoped>

</style>
