<script lang="ts" setup>
import { ref } from 'vue'
import { graphic } from 'echarts'

const { data = [], platform = [] } = defineProps<{
  data: any[]
  platform: string[]
}>()

const graphicFactory = (side) => {
  return {
    type: 'text',
    bottom: '8',
    ...side,
    style: {
      text: '',
      textAlign: 'center',
      fill: '#4E5969',
      fontSize: 12,
    },
  }
}

const graphicElements = ref([graphicFactory({ left: '2.6%' }), graphicFactory({ right: 0 })])

const chartOptions = ref({
  dataset: {
    dimensions: ['date', ...platform],
    source: data,
  },
  grid: {
    left: '2.6%',
    right: '0',
    top: '10',
    bottom: '30',
  },
  xAxis: {
    type: 'category',
    offset: 2,
    boundaryGap: false,
    axisLabel: {
      color: '#4E5969',
      formatter(value, idx) {
        if (idx === 0)
          return ''
        if (idx === data.length - 1)
          return ''

        return `${value}`
      },
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: '#E5E8EF',
      },
    },
    axisPointer: {
      show: true,
      lineStyle: {
        color: '#23ADFF',
        width: 2,
      },
    },
  },
  yAxis: {
    type: 'value',
    axisLine: {
      show: false,
    },
    axisLabel: {
      formatter(value, idx) {
        if (idx === 0)
          return value
        return `${value}`
      },
    },
    splitLine: {
      show: true,
      lineStyle: {
        type: 'dashed',
        color: '#E5E8EF',
      },
    },
  },
  tooltip: {
    trigger: 'axis',
    confine: true,
    formatter(params) {
      let str = ''
      str += `${params[0].axisValueLabel}<br/>合计:${params[0].data?.sum}<br/>`
      params.forEach((item, idx) => {
        str += `${item.marker}${item.seriesName}: ${(item.data?.[item.seriesName] ?? 0)}`
        str += idx === params.length - 1 ? '' : '<br/>'
      })
      return str
    },
  },
  graphic: {
    elements: graphicElements.value,
  },
  dataZoom: {
    type: 'inside',
  },
  series: [...platform.map(() => ({
    type: 'line',
    smooth: true,
    symbolSize: 12,
    emphasis: {
      focus: 'series',
      itemStyle: {
        borderWidth: 2,
      },
    },
    lineStyle: {
      width: 3,
    },
    showSymbol: false,
    areaStyle: {
      opacity: 0.8,
      color: new graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: 'rgba(17, 126, 255, 0.16)',
        },
        {
          offset: 1,
          color: 'rgba(17, 128, 255, 0)',
        },
      ]),
    },
  }))],
})
</script>

<script lang="ts">
export default { name: 'NewVipStaChart' }
</script>

<template>
  <div class="ma-content-block p-3 mt-3">
    <MaCharts height="400px" :option="chartOptions" />
  </div>
</template>

<style scoped>

</style>
