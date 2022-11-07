<script lang="ts" setup>
import { jsonToSheetXlsx } from '@cps/excel'
import { useApi } from '@/api'
import { cloneDeep, isMobile, isObject } from '@/utils'
import type { StaByPlatformParams } from '@/api/order/sta'
import NewVipStaTable from '@/views/dashboard/components/components/newVipSta/NewVipStaTable.vue'
import NewVipStaChart from '@/views/dashboard/components/components/newVipSta/NewVipStaChart.vue'
import { useDictStore } from '@/store'

const platformData = ref([])
const chartData = ref([])
const platformLoading = ref(true)
const curPlatformCode = ref<string[]>([])
const getPlatformData = async (params?: StaByPlatformParams) => {
  platformLoading.value = true
  const apiParams = { ...params }
  const { data } = await useApi.orders.sta.getStaByPlatform(apiParams)
  platformData.value = data
  curPlatformCode.value = Object.keys(data[0] ?? {}).filter(item => !['', 'date', 'sum'].includes(item))
  const chartDataClone = cloneDeep(data).filter(item => item.date !== '合计')
  chartData.value = chartDataClone.map((item) => {
    for (const i in item) {
      if (isObject(item[i]))
        item[i] = item[i].sum
    }
    return item
  })
  platformLoading.value = false
}

const exportAction = () => {
  console.log('导出')
  const dataClone = cloneDeep(platformData.value)
  const data = dataClone.map((item) => {
    for (const i in item) {
      if (isObject(item[i])) {
        for (const itemKey in item[i])
          item[`${i}-${itemKey}`] = item[i][itemKey]

        delete item[i]
      }
    }
    return item
  })
  console.log(data)
  jsonToSheetXlsx({
    data,
    filename: '使用key作为默认头部.xlsx',
  })
}
const dictStore = useDictStore()
const platformCode = dictStore.getPlatformDict
const formData = reactive<StaByPlatformParams>({ dateMonth: '', platform: [] })
const onSubmit = () => {
  getPlatformData(formData)
}
getPlatformData()
</script>

<script lang="ts">
export default { name: 'NewVipSta' }
</script>

<template>
  <div class="bg-white p-4">
    <div class="mb-3 flex flex-col lg:flex-row justify-between">
      <a-space :fill="isMobile" :direction="isMobile ? 'vertical' : 'horizontal'">
        <a-tooltip content="天数小于100不统计,100>=1年<=730,731>=2年<=1095,1096>=3年<=1200,以上>=1200,">
          <span class="flex items-center font-bold">优课会员新增统计表<icon-question-circle /></span>
        </a-tooltip>
        <a-month-picker v-model="formData.dateMonth" />
        <a-select
          v-model="formData.platform" multiple :max-tag-count="2" placeholder="过滤平台"
          :trigger-props="{ autoFitPopupMinWidth: true }"
        >
          <a-option v-for="item in platformCode" :key="item.id" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
        <a-button class="w-full lg:mt-0 lg:w-auto" type="primary" html-type="submit" @click="onSubmit">
          <icon-search />
          提交
        </a-button>
      </a-space>
      <a-space :fill="isMobile" :direction="isMobile ? 'vertical' : 'horizontal'">
        <a-button class="w-full mt-2 lg:mt-0 lg:w-auto" @click="exportAction">
          <icon-download />
          导出
        </a-button>
      </a-space>
    </div>
    <a-tabs default-active-key="1">
      <a-tab-pane key="1" title="图表">
        <NewVipStaChart v-if="!platformLoading" :data="chartData" :platform="curPlatformCode" />
      </a-tab-pane>
      <a-tab-pane key="2" title="表格">
        <NewVipStaTable :data="platformData" :loading="platformLoading" :platform="curPlatformCode" />
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<style scoped>

</style>
