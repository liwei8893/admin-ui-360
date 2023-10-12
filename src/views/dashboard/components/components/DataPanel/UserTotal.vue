<template>
  <a-space direction="vertical" fill size="large">
    <a-button-group class="ml-2">
      <a-button :type="timeIndex === 0 ? 'primary' : undefined " @click="timeIndex = 0">
        今日
      </a-button>
      <a-button :type="timeIndex === 1 ? 'primary' : undefined " @click="timeIndex = 1">
        昨日
      </a-button>
      <a-button :type="timeIndex === 2 ? 'primary' : undefined " @click="timeIndex = 2">
        当月
      </a-button>
    </a-button-group>
    <a-grid :cols="24" :row-gap="16" class="panel">
      <a-grid-item class="panel-col" :span="{ xs: 8, sm: 8, md: 8, lg: 8, xl: 8, xxl: 8 }">
        <a-space>
          <a-avatar :size="54" class="col-avatar">
            <img
              alt="avatar"
              src="//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/288b89194e657603ff40db39e8072640.svg~tplv-49unhts6dw-image.image"
            >
          </a-avatar>
          <a-statistic
            title="点击人数合计"
            :value="dataTotal"
            :precision="0"
            :value-from="0"
            animation
            show-group-separator
          >
            <template #suffix>
              次
            </template>
          </a-statistic>
        </a-space>
      </a-grid-item>
      <a-grid-item class="panel-col" :span="{ xs: 8, sm: 8, md: 8, lg: 8, xl: 8, xxl: 8 }">
        <a-space>
          <a-avatar :size="54" class="col-avatar">
            <img
              alt="avatar"
              src="//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/288b89194e657603ff40db39e8072640.svg~tplv-49unhts6dw-image.image"
            >
          </a-avatar>
          <a-statistic
            title="新增会员数量"
            :value="usersDiffTotal"
            :precision="0"
            :value-from="0"
            animation
            show-group-separator
          >
            <template #suffix>
              次
            </template>
          </a-statistic>
        </a-space>
      </a-grid-item>
      <a-grid-item class="panel-col" :span="{ xs: 8, sm: 8, md: 8, lg: 8, xl: 8, xxl: 8 }">
        <a-space>
          <a-avatar :size="54" class="col-avatar">
            <img
              alt="avatar"
              src="//p3-armor.byteimg.com/tos-cn-i-49unhts6dw/288b89194e657603ff40db39e8072640.svg~tplv-49unhts6dw-image.image"
            >
          </a-avatar>
          <a-statistic
            title="总会员数量"
            :value="usersTotal"
            :precision="0"
            :value-from="0"
            animation
            show-group-separator
          >
            <template #suffix>
              次
            </template>
          </a-statistic>
        </a-space>
      </a-grid-item>

      <a-grid-item :span="24">
        <a-divider class="panel-border" />
      </a-grid-item>
    </a-grid>

    <!--    <a-grid :cols="24" :row-gap="16" class="panel"> -->
    <!--      <a-grid-item -->
    <!--        v-for="(item, key) of dataItem" -->
    <!--        :key="key" -->
    <!--        class="panel-col" -->
    <!--        :span="{ xs: 24, sm: 24, md: 12, lg: 12, xl: 12, xxl: 8 }" -->
    <!--      > -->
    <!--        <a-space> -->
    <!--          <h2 class="w-[80px] text-lg font-bold"> -->
    <!--            {{ item.page }} -->
    <!--          </h2> -->
    <!--          <a-statistic -->
    <!--            class="w-[100px]" -->
    <!--            title="H5端" -->
    <!--            :value="item.h5" -->
    <!--            :precision="0" -->
    <!--            :value-from="0" -->
    <!--            animation -->
    <!--            show-group-separator -->
    <!--          > -->
    <!--            <template #suffix> -->
    <!--              次 -->
    <!--            </template> -->
    <!--          </a-statistic> -->
    <!--          <a-statistic -->
    <!--            class="w-[100px]" -->
    <!--            title="PC端" -->
    <!--            :value="item.pc" -->
    <!--            :precision="0" -->
    <!--            :value-from="0" -->
    <!--            animation -->
    <!--            show-group-separator -->
    <!--          > -->
    <!--            <template #suffix> -->
    <!--              次 -->
    <!--            </template> -->
    <!--          </a-statistic> -->
    <!--          <a-statistic -->
    <!--            class="w-[100px]" -->
    <!--            title="合计" -->
    <!--            :value="item.pc + item.h5" -->
    <!--            :precision="0" -->
    <!--            :value-from="0" -->
    <!--            animation -->
    <!--            show-group-separator -->
    <!--          > -->
    <!--            <template #suffix> -->
    <!--              次 -->
    <!--            </template> -->
    <!--          </a-statistic> -->
    <!--        </a-space> -->
    <!--      </a-grid-item> -->
    <!--    </a-grid> -->

    <MaChart v-if="dataItem?.length" height="400px" :option="chartOptions" />
  </a-space>
</template>

<script lang="ts" setup>
import { useChart } from '@/hooks/useChart'
import { useApi } from '@/api'
import { dateUtil } from '@/utils'

const timeIndex = ref(0)
watch(timeIndex, () => {
  getData()
  getDataTotal()
  getUsersDiffTotal()
})

const dataItem = ref()

function pageKey() {
  return ['首页', '小学版', '初中版', '高中版', '优品', '学习中心'].reduce((acc, cur) => {
    acc[cur] = ''
    return acc
  }, {})
}
const getTimeParams = computed(() => {
  const params = { start_time: 0, end_time: 0 }
  if (timeIndex.value === 0) {
    params.start_time = dateUtil().startOf('day').unix()
    params.end_time = dateUtil().endOf('day').unix()
  }
  else if (timeIndex.value === 1) {
    params.start_time = dateUtil().subtract(1, 'day').startOf('day').unix()
    params.end_time = dateUtil().subtract(1, 'day').endOf('day').unix()
  }
  else {
    params.start_time = dateUtil().startOf('month').unix()
    params.end_time = dateUtil().endOf('month').unix()
  }
  return params
})

const usersTotal = ref(0)
const usersDiffTotal = ref(0)
async function getUsersTotal() {
  const { data } = await useApi.sta.getUsersTotal()
  usersTotal.value = data.count
}
async function getUsersDiffTotal() {
  const { data } = await useApi.sta.getUsersTotal({ ...getTimeParams.value })
  usersDiffTotal.value = data.count
}
getUsersDiffTotal()
getUsersTotal()

async function getData() {
  const { data } = await useApi.sta.getAccessLogMod({ ...getTimeParams.value })
  // 重组图表数据
  const groupedData = data.reduce((acc, item) => {
    const page = item.page
    if (!acc[page])
      acc[page] = { page, h5: 0, pc: 0 }

    if (item.device === 1)
      acc[page].pc += item.count

    if (item.device === 2)
      acc[page].h5 += item.count

    return acc
  }, pageKey())
  dataItem.value = Object.values(groupedData)
}
getData()
const dataTotal = ref(0)
async function getDataTotal() {
  const { data } = await useApi.sta.getAccessLogTotal({ ...getTimeParams.value })
  dataTotal.value = data.count
}
getDataTotal()
const { xAxisDefault, yAxisDefault, lineSeriesDefault } = useChart()
const chartOptions = ref({
  dataset: {
    dimensions: ['page', 'h5', 'pc'],
    source: dataItem,
  },
  grid: { left: '4%', right: '4%', top: '10', bottom: '30' },
  yAxis: yAxisDefault(),
  xAxis: xAxisDefault(),
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter(params) {
      let str = ''
      str += `${params[0].axisValueLabel}<br/>合计:${params[0].data?.pc + params[0].data?.h5}<br/>`
      params.forEach((item, idx) => {
        str += `${item.marker}${item.seriesName}: ${(item.data?.[item.seriesName] ?? 0)}`
        str += idx === params.length - 1 ? '' : '<br/>'
      })
      return str
    },
  },
  series: [
    lineSeriesDefault({}, { form: 'rgba(180,204,248,1)', to: 'rgba(0,117,251,1)' }),
    lineSeriesDefault({ }, { form: 'rgba(248,235,180,1)', to: 'rgba(251,196,0,1)' }),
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
