<script lang="ts" setup>
import { StaTimeClassEnum } from '@/enums/staEnum'
import { useDictStore } from '@/store'
import { isMobile, isObject } from '@/utils'

const { loading = true, data = [], platform = [] } = defineProps<{
  data: any[]
  loading: boolean
  platform: string[]
}>()
const dictStore = useDictStore()
const columns = ref()
const scroll = ref({ maxHeight: isMobile ? `${document.body.offsetHeight - 360}px` : `${document.body.offsetHeight - 200}px` })
// 变更需求,去掉0
const handleData = computed(() => {
  return data.map((item) => {
    Object.keys(item).forEach((key) => {
      if (isObject(item[key])) {
        Object.keys(item[key]).forEach((childKey) => {
          item[key][childKey] === 0 && (item[key][childKey] = '')
        })
      }
      item[key] === 0 && (item[key] = '')
    })
    return item
  })
})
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
            title: StaTimeClassEnum.d05,
            dataIndex: `${item.key}.d05`,
            align: 'center',
            width: 70,
          },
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
          {
            title: StaTimeClassEnum.d5,
            dataIndex: `${item.key}.d5`,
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
      :columns="columns" :data="handleData" :loading="loading" :pagination="false" stripe
      :bordered="{ cell: true }" :scroll="scroll"
    />
  </div>
</template>

<style scoped>
</style>
