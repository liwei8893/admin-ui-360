<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'

const crudRef = ref()

const dictStore = useDictStore()
const defaultPlatform = computed(() => dictStore.platformDict.map(item => item.key)?.[0] ?? '')
const OrderEndDayOpt = [
  { label: '已过期30天内', value: 1 },
  { label: '已过期60天内', value: 2 },
  { label: '已过期90天内', value: 3 },
  { label: '30天内到期', value: 4 },
  { label: '60天内到期', value: 5 },
  { label: '90天内到期', value: 6 },
  { label: '180天内到期', value: 7 },
]
const orderEndDayMap = {
  1: [-30, 0],
  2: [-60, 0],
  3: [-90, 0],
  4: [0, 30],
  5: [0, 60],
  6: [0, 90],
  7: [0, 180],
}
const OrderInDateOpt = [
  { label: '3个月内', value: 1 },
  { label: '6个月', value: 2 },
  { label: '1年', value: 3 },
  { label: '1年半', value: 4 },
  { label: '2年', value: 5 },
  { label: '3年', value: 6 },
  { label: '3年以上', value: 7 },
]
const orderInDateMap = {
  1: [0, 100],
  2: [100, 200],
  3: [200, 400],
  4: [400, 600],
  5: [600, 800],
  6: [800, 1100],
  7: [1100, 4000],
}
const crud = reactive<BasicCrud>({
  isDbClickEdit: false,
  rowSelection: {
    showCheckedAll: true,
  },
  searchCustomerLayout: true,
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: false,
  operationWidth: 160,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  api: useApi.sta.renewEarlyWarning,
  beforeRequest: (params) => {
    params.order_end_day_search = orderEndDayMap[params.order_end_day]
    params.indate = orderInDateMap[params.order_indate]
  },
  export: { show: true, url: 'sta/renewEarlyWarning/export', auth: ['sta:renewEarlyWarning'] },
})
const columns = reactive<BasicColumn[]>([
  {
    dataIndex: 'user_name',
    title: '学员姓名',
    width: 130,
    fixed: 'left',
  },
  {
    dataIndex: 'mobile',
    title: '手机号',
    formType: 'input',
    search: true,
    width: 130,
    fixed: 'left',
  },
  {
    dataIndex: 'platform',
    title: '平台编号',
    formType: 'select',
    searchDefaultValue: defaultPlatform.value,
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    width: 120,
    search: true,
    customRender: ({ record }) => {
      const platform = record?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
    fixed: 'left',
  },
  {
    dataIndex: 'course_record_count',
    title: '听课节数',
    width: 120,
  },
  {
    dataIndex: 'course_record_sum_time',
    title: '听课总时长秒',
    width: 120,
  },
  {
    dataIndex: 'course_record_sum_time_hour',
    title: '听课总时长小时',
    width: 140,
  },
  {
    dataIndex: 'login_count',
    title: '登录次数',
    width: 120,
  },
  {
    dataIndex: 'order_indate',
    title: '报名天数',
    width: 120,
    search: true,
    formType: 'select',
    dict: { data: OrderInDateOpt },
  },
  {
    dataIndex: 'grade_name',
    title: '年级',
    width: 120,
  },
  {
    dataIndex: 'order_created_at',
    title: '报名时间',
    formType: 'range',
    search: false,
    width: 180,
  },
  {
    dataIndex: 'order_end_date',
    title: '到期时间',
    width: 180,
  },
  {
    dataIndex: 'order_end_day',
    title: '剩余天数',
    width: 120,
    search: true,
    searchDefaultValue: 4,
    formType: 'select',
    dict: { data: OrderEndDayOpt },
    fixed: 'right',
  },
])
</script>

<script lang="tsx">
export default { name: 'sta:orderRenew' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<style scoped>

</style>
