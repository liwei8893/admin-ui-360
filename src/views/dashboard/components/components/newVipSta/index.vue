<template>
  <div class="ma-content-block px-4 pb-4">
    <a-tabs default-active-key="2">
      <a-tab-pane key="1" title="图表">
        <a-spin :loading="platformLoading" tip="加载中..." class="h-[400px] w-full">
          <NewVipStaChart v-if="!platformLoading" :data="chartData" :platform="curPlatformCode" />
        </a-spin>
      </a-tab-pane>
      <a-tab-pane key="2" title="表格">
        <NewVipStaTable :data="platformData" :loading="platformLoading" :platform="curPlatformCode" />
      </a-tab-pane>
      <template #extra>
        <div class="flex flex-col justify-between lg:flex-row">
          <a-space :fill="isMobile" :direction="isMobile ? 'vertical' : 'horizontal'">
            <a-tooltip content="天数小于100不统计,100>=1年<=730,731>=2年<=1095,1096>=3年<=1200,以上>=1200,">
              <span class="flex items-center font-bold">会员新增统计表<icon-question-circle /></span>
            </a-tooltip>
            <a-month-picker v-model="formData.dateMonth" />
            <a-select
              v-model="formData.platform" multiple :max-tag-count="1" placeholder="过滤平台"
              :trigger-props="{ autoFitPopupMinWidth: true }"
            >
              <a-option v-for="item in platformCode" :key="item.id" :value="item.key">
                {{ item.title }}
              </a-option>
            </a-select>
            <a-button class="w-full  lg:w-auto" type="primary" html-type="submit" @click="onSubmit">
              <icon-search />
              提交
            </a-button>
            <a-button class="w-full  lg:mt-0 lg:w-auto" @click="exportAction">
              <icon-download />
              导出
            </a-button>
          </a-space>
        </div>
      </template>
    </a-tabs>
  </div>
</template>

<script lang="ts" setup>
import { jsonToSheetXlsx } from '@cps/excel'
import { useApi } from '@/api'
import { cloneDeep, isMobile, isObject } from '@/utils'
import type { StaByPlatformParams } from '@/api/order/sta'
import NewVipStaTable from '@/views/dashboard/components/components/newVipSta/NewVipStaTable.vue'
import NewVipStaChart from '@/views/dashboard/components/components/newVipSta/NewVipStaChart.vue'
import { useDictStore } from '@/store'
import { StaTimeClassEnum } from '@/enums/staEnum'

const platformData = ref([])
const chartData = ref([])
const platformLoading = ref(true)
const curPlatformCode = ref<string[]>([])
const getPlatformData = async (params?: StaByPlatformParams) => {
  platformLoading.value = true
  const apiParams = { ...params }
  const { data } = await useApi.orders.sta.getNewVipSta(apiParams)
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
  console.log(chartData)
  platformLoading.value = false
}

const dictStore = useDictStore()
const platformCode = dictStore.getPlatformDict

const exportAction = () => {
  const dataClone = cloneDeep(platformData.value)
  const data = dataClone.map((item) => {
    for (const i in item) {
      if (i === 'date') {
        item['日期'] = item[i]
        delete item[i]
      }
      if (i === 'sum') {
        item['合计'] = item[i]
        delete item[i]
      }
      if (isObject(item[i])) {
        for (const itemKey in item[i]) {
          if (['other', 'sum'].includes(itemKey))
            continue

          const platformItem = platformCode.find(item => item.key === i)
          const title = platformItem?.title ?? '无平台'
          item[`${title}-${StaTimeClassEnum[itemKey] ?? itemKey}`] = item[i][itemKey]
        }

        delete item[i]
      }
    }
    return item
  })
  jsonToSheetXlsx({
    data,
    filename: '会员新增统计表.xlsx',
    json2sheetOpts: {
      // 指定顺序
      header: ['日期', '合计'],
    },
  })
}

const formData = reactive<StaByPlatformParams>({ dateMonth: '', platform: [] })
const onSubmit = () => {
  getPlatformData(formData)
}
getPlatformData()
</script>

<script lang="ts">
export default { name: 'NewVipSta' }
</script>

<style scoped>

</style>
