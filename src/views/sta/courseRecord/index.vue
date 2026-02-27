<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { parseInt } from 'lodash-es'
import { useApi } from '@/api'
import { useDictStore } from '@/store'

const crudRef = ref()

const dictStore = useDictStore()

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
  api: useApi.sta.courseRecord,
  beforeRequest: (params) => {
  },
  export: { show: true, url: 'sta/courseRecord/export', auth: ['sta:courseRecord'] },
})
const columns = reactive<BasicColumn[]>([
  {
    dataIndex: 'users.user_name',
    title: '学员姓名',
    width: 130,
  },
  {
    dataIndex: 'mobile',
    title: '手机号',
    formType: 'input',
    search: true,
    width: 130,
    customRender: ({ record }) => {
      return record.users.mobile
    },
  },
  {
    dataIndex: 'platform',
    title: '平台编号',
    formType: 'select',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    width: 120,
    search: true,
    customRender: ({ record }) => {
      const platform = record?.users?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
  },
  {
    dataIndex: 'course_basis_title',
    formType: 'input',
    title: '课程名称',
    width: 220,
    search: true,
    customRender: ({ record }) => {
      return record.course_basis?.title ?? ''
    },
  },
  {
    dataIndex: 'course_period.title',
    title: '章节名称',
    width: 220,
  },
  {
    dataIndex: 'watch_time',
    title: '听课时长',
    width: 120,
    customRender: ({ record }) => {
      return `${parseInt(String(record.watch_time / 60))}分钟`
    },
  },
  {
    dataIndex: 'video_duration',
    title: '视频时长',
    width: 120,
    customRender: ({ record }) => {
      return `${parseInt(String(record.video_duration / 60))}分钟`
    },
  },
  {
    dataIndex: 'timeRate',
    title: '完课率',
    width: 120,
    customRender: ({ record }) => {
      return `${record.timeRate}%`
    },
  },
  {
    dataIndex: 'created_at',
    title: '报名时间',
    formType: 'range',
    showTime: true,
    timePickerProps: {
      defaultValue: ['00:00:00', '00:00:00'],
    },
    search: true,
    width: 180,
    customRender: ({ record }) => {
      return record.order_created_at
    },
  },
])
</script>

<script lang="tsx">
export default { name: 'sta:courseRecord' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<style scoped>

</style>
