<template>
  <div class="ma-content-block mt-3 md:flex">
    <div class="h-[80vh] flex-1">
      <MaChart v-if="isInit" :option="chartOptions" />
    </div>
    <div class="flex h-[80vh] shrink-0 flex-col items-center overflow-scroll pb-4">
      <div class="flex font-bold">
        <div class="w-[120px]">
          地域
        </div>
        <div class="w-[80px]">
          用户数
        </div>
        <div class="w-[80px]">
          占比
        </div>
      </div>
      <div v-for="(item, index) in mapData" :key="index" class="flex">
        <div class="w-[120px]">
          {{ item.name }}
        </div>
        <span class="w-[80px]">{{ item.value }}</span>
        <span class="w-[80px]">{{ `${item.rate}%` }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useFetch } from '@vueuse/core'
import * as echarts from 'echarts/core'
import { useApi } from '@/api'
interface ArealItem {
  name: string
  value: number
  rate: number
}
const mapData: Ref<ArealItem[]> = ref<ArealItem[]>([])
const chartOptions = ref({
  backgroundColor: '', // 背景颜色
  title: {
    text: '',
    subtext: '',
    color: '#fff',
    x: 'center',
  },
  // 是视觉映射组件，用于进行『视觉编码』，也就是将数据映射到视觉元素（视觉通道）。
  visualMap: {
    // 左下角定义 在选中范围中的视觉元素 渐变地区颜色
    type: 'piecewise', // 类型为分段型
    top: 'bottom',
    // calculable: true, //是否显示拖拽用的手柄（手柄能拖拽调整选中范围）。
    right: 10,
    splitNumber: 6,
    seriesIndex: [0],
    itemWidth: 20, // 每个图元的宽度
    itemGap: 2, // 每两个图元之间的间隔距离，单位为px
    pieces: [
      // 自定义每一段的范围，以及每一段的文字
      { gte: 6000, label: '6000人以上', color: '#1890FF' }, // 不指定 max，表示 max 为无限大（Infinity）。
      {
        gte: 5000,
        lte: 5999,
        label: '5000-5999人',
        color: '#4ba9ff',
      },
      {
        gte: 4000,
        lte: 4999,
        label: '4000-4999人',
        color: '#6eb7ff',
      },
      {
        gte: 3000,
        lte: 3999,
        label: '3000-3999人',
        color: '#88c9ff',
      },
      {
        gte: 2000,
        lte: 2999,
        label: '2000-2999人',
        color: '#b4d9ff',
      },
      {
        gte: 1000,
        lte: 1999,
        label: '1000-1999人',
        color: '#c3e3ff',
      },
      {
        gte: 1,
        lte: 999,
        label: '1-999人',
        color: '#d0e4ff',
      },
      { lte: 0, label: '无', color: '#FAFAFA' }, // 不指定 min，表示 min 为无限大（-Infinity）。
    ],
    textStyle: {
      color: '#737373',
    },
  },
  // 提示框，鼠标移入
  tooltip: {
    show: true, // 鼠标移入是否触发数据
    trigger: 'item', // 出发方式
    formatter: '{b}-用户数量：{c}',
  },
  // 配置地图的数据，并且显示
  series: [
    {
      name: '用户分布图',
      type: 'map', // 地图种类
      map: 'china', // 地图类型。
      data: mapData,
      nameMap: {
        重庆市: '重庆',
        北京市: '北京',
        天津市: '天津',
      },
      zoom: 1.2, // 放大比例
      label: {
        // 图形上的文本标签，可用于说明图形的一些数据信息
        show: true,
      },
    },
  ],
})
const isInit = ref(false)
const getData = async () => {
  const { data } = await useApi.users.sta.getArealDistribution()
  // 计算总和
  const sumUser = data?.reduce((pre, item) => pre + (item?.value ?? 0), 0) ?? 0
  mapData.value = data.map((item) => {
    return {
      name: item.name,
      value: item.value,
      rate: Math.floor((item.value / sumUser) * 10000) / 100,
    }
  })
  const { data: deo } = await useFetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json').get().json()
  echarts.registerMap('china', deo.value)
  isInit.value = true
}
getData()
</script>

<script lang="ts">
export default { name: 'ArealDistribution' }
</script>

<style scoped>

</style>
