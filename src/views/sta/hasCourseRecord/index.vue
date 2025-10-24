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
  api: useApi.sta.hasCourseRecord,
  beforeRequest: (params) => {
  },
  export: { show: true, url: 'sta/hasCourseRecord/export', auth: ['sta:hasCourseRecord'] },
})
const columns = reactive<BasicColumn[]>([
  {
    dataIndex: 'user_name',
    title: '学员姓名',
    width: 130,
  },
  {
    dataIndex: 'grade_name',
    title: '学员年级',
    width: 130,
  },
  {
    dataIndex: 'mobile',
    title: '手机号',
    formType: 'input',
    search: true,
    width: 130,
  },
  {
    dataIndex: 'platform',
    title: '平台编号',
    formType: 'select',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    width: 120,
    search: true,
    customRender: ({ record }) => {
      const platform = record?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
  },
  {
    dataIndex: 'has_record',
    title: '是否听课',
    width: 120,
    customRender: ({ record }) => {
      return record.has_record ? <A-Tag color="arcoblue" bordered>是</A-Tag> : <A-Tag color="red" bordered>否</A-Tag>
    },
  },
  {
    dataIndex: 'has_login',
    title: '是否登录',
    width: 120,
    customRender: ({ record }) => {
      return record.has_login ? <A-Tag color="arcoblue" bordered>是</A-Tag> : <A-Tag color="red" bordered>否</A-Tag>
    },
  },
  {
    dataIndex: 'watch_time_sum',
    title: '听课总时长',
    width: 120,
    customRender: ({ record }) => {
      return `${parseInt(String(record.watch_time_sum / 60))}分钟`
    },
  },
  {
    dataIndex: 'created_at',
    title: '报名时间',
    formType: 'range',
    searchSpan: 8,
    search: true,
    width: 180,
    customRender: ({ record }) => {
      return record.order_created_at
    },
  },
  {
    dataIndex: 'last_login_time',
    title: '最后登录时间',
    formType: 'range',
    searchSpan: 8,
    search: false,
    width: 180,
  },
  {
    dataIndex: 'course_end_time',
    title: '到期时间',
    formType: 'range',
    searchSpan: 8,
    search: false,
    width: 180,
  },
])
</script>

<script lang="tsx">
export default { name: 'sta:hasCourseRecord' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<style scoped>

</style>
