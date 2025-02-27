<script lang="ts" setup>
import type { DailyListItem } from '@/api/sta'
import { useApi } from '@/api'
import { useChart } from '@/hooks/useChart'
import { dateUtil } from '@/utils'

const formData = ref({
  dateRange: 1,
})
const dateRangeOpt = ref([
  { label: '近七天', value: 1 },
  { label: '近一月', value: 2 },
  { label: '近三个月', value: 3 },
  { label: '近一年', value: 4 },
])
const dateParams = computed(() => {
  const dateMap = [-7, -30, -90, -365]
  const diff = dateMap[formData.value.dateRange - 1] || -7
  return {
    start_date: dateUtil().add(diff, 'days').format('YYYY-MM-DD'),
    end_date: dateUtil().format('YYYY-MM-DD'),
  }
})
const dailyData = ref<DailyListItem[]>([])
async function getDailyList() {
  const { data } = await useApi.sta.getDailyList(dateParams.value)
  dailyData.value = data
}
getDailyList()

function handleSearch() {
  getDailyList()
}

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
const loginUserChartOptions = ref({
  title: {
    text: '登陆人数',
    x: 'center',
  },
  dataset: {
    dimensions: ['date', 'login_user'],
    source: dailyData,
  },
  grid: { left: '60', right: '60', top: '30', bottom: '30' },
  yAxis: yAxisDefault({ name: '(数量)' }),
  xAxis: xAxisDefault({ name: '(日期)' }),
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter: (params: any[]) => `${params[0].axisValueLabel}<br/>登陆人数:${params[0].data?.[params[0].seriesName]}`,
  },
  series: [
    lineSeriesDefault({}, { form: 'rgba(180,204,248,1)', to: 'rgba(0,117,251,1)' }),
  ],
})
const learningUserChartOptions = ref({
  title: {
    text: '看课人数',
    x: 'center',
  },
  dataset: {
    dimensions: ['date', 'learning_user'],
    source: dailyData,
  },
  grid: { left: '60', right: '60', top: '30', bottom: '30' },
  yAxis: yAxisDefault({ name: '(数量)' }),
  xAxis: xAxisDefault({ name: '(日期)' }),
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter: (params: any[]) => `${params[0].axisValueLabel}<br/>看课人数:${params[0].data?.[params[0].seriesName]}`,
  },
  series: [
    lineSeriesDefault({}, { form: 'rgba(180,204,248,1)', to: 'rgba(0,117,251,1)' }),
  ],
})
const quesUserChartOptions = ref({
  title: {
    text: '做题人数',
    x: 'center',
  },
  dataset: {
    dimensions: ['date', 'ques_user'],
    source: dailyData,
  },
  grid: { left: '60', right: '60', top: '30', bottom: '30' },
  yAxis: yAxisDefault({ name: '(数量)' }),
  xAxis: xAxisDefault({ name: '(日期)' }),
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter: (params: any[]) => `${params[0].axisValueLabel}<br/>做题人数:${params[0].data?.[params[0].seriesName]}`,
  },
  series: [
    lineSeriesDefault({}, { form: 'rgba(180,204,248,1)', to: 'rgba(0,117,251,1)' }),
  ],
})
</script>

<template>
  <div>
    <a-form :model="formData">
      <a-row align="start" justify="center" :gutter="12">
        <a-col :span="4">
          <a-form-item label="日期">
            <a-select v-model="formData.dateRange">
              <a-option v-for="item in dateRangeOpt" :key="item.value" :value="item.value">
                {{ item.label }}
              </a-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="4">
          <a-button type="primary" @click="handleSearch">
            搜索
          </a-button>
        </a-col>
      </a-row>
    </a-form>
    <a-space direction="vertical" fill size="large" class="mb-8">
      <MaChart v-if="dailyData?.length" height="400px" :option="hitsChartOptions" />
      <MaChart v-if="dailyData?.length" height="400px" :option="addUserChartOptions" />
      <MaChart v-if="dailyData?.length" height="400px" :option="loginUserChartOptions" />
      <MaChart v-if="dailyData?.length" height="400px" :option="learningUserChartOptions" />
      <MaChart v-if="dailyData?.length" height="400px" :option="quesUserChartOptions" />
      <MaChart v-if="dailyData?.length" height="400px" :option="totalUserChartOptions" />
    </a-space>
  </div>
</template>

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
