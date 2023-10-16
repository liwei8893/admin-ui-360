<template>
  <a-space direction="vertical" fill size="large" class="mb-8">
    <MaChart v-if="dailyData?.length" height="400px" :option="hitsChartOptions" />
    <MaChart v-if="dailyData?.length" height="400px" :option="addUserChartOptions" />
    <MaChart v-if="dailyData?.length" height="400px" :option="totalUserChartOptions" />
  </a-space>
</template>

<script lang="ts" setup>
import type { DailyListItem } from '@/api/sta'
import { useChart } from '@/hooks/useChart'
import { useApi } from '@/api'

const dailyData = ref<DailyListItem[]>([])
async function getDailyList() {
  const { data } = await useApi.sta.getDailyList()
  dailyData.value = data
}
getDailyList()
const { xAxisDefault, yAxisDefault, lineSeriesDefault } = useChart()
const hitsChartOptions = ref({
  title: {
    text: '网站点击量',
    x: 'center',
  },
  dataset: {
    dimensions: ['date', 'hits'],
    source: dailyData,
  },
  grid: { left: '60', right: '60', top: '30', bottom: '30' },
  yAxis: yAxisDefault({ name: '(数量)' }),
  xAxis: xAxisDefault({ name: '(日期)' }),
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter: (params: any[]) => `${params[0].axisValueLabel}<br/>点击量:${params[0].data?.[params[0].seriesName]}`,
  },
  series: [
    lineSeriesDefault({}, { form: 'rgba(180,204,248,1)', to: 'rgba(0,117,251,1)' }),
  ],
})
const addUserChartOptions = ref({
  title: {
    text: '会员新增',
    x: 'center',
  },
  dataset: {
    dimensions: ['date', 'add_user'],
    source: dailyData,
  },
  grid: { left: '60', right: '60', top: '30', bottom: '30' },
  yAxis: yAxisDefault({ name: '(数量)' }),
  xAxis: xAxisDefault({ name: '(日期)' }),
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter: (params: any[]) => `${params[0].axisValueLabel}<br/>用户数:${params[0].data?.[params[0].seriesName]}`,
  },
  series: [
    lineSeriesDefault({}, { form: 'rgba(180,204,248,1)', to: 'rgba(0,117,251,1)' }),
  ],
})
const totalUserChartOptions = ref({
  title: {
    text: '会员总数',
    x: 'center',
  },
  dataset: {
    dimensions: ['date', 'total_user'],
    source: dailyData,
  },
  grid: { left: '60', right: '60', top: '30', bottom: '30' },
  yAxis: yAxisDefault({ name: '(数量)' }),
  xAxis: xAxisDefault({ name: '(日期)' }),
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter: (params: any[]) => `${params[0].axisValueLabel}<br/>用户数:${params[0].data?.[params[0].seriesName]}`,
  },
  series: [
    lineSeriesDefault({}, { form: 'rgba(180,204,248,1)', to: 'rgba(0,117,251,1)' }),
  ],
})
</script>

<style scoped>
.arco-grid.panel {
  margin-bottom: 0;
  padding: 16px 20px 0 20px;
}
.panel-col {
  padding-left: 43px;
  border-right: 1px solid rgb(var(--gray-2));
}
.col-avatar {
  margin-right: 12px;
  background-color: var(--color-fill-2);
}
.up-icon {
  color: rgb(var(--red-6));
}
.unit {
  margin-left: 8px;
  color: rgb(var(--gray-8));
  font-size: 12px;
}
:deep(.panel-border) {
  margin: 4px 0 0 0;
}
</style>
