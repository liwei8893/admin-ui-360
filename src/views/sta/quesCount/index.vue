<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'

defineOptions({
  name: 'sta:quesCount',
})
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
  api: useApi.sta.quesCount,
  beforeRequest: (params) => {
  },
  export: { show: true, url: 'sta/quesCount/export', auth: ['sta:hasCourseRecord'] },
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
    dataIndex: 'ques_count',
    title: '做题数量',
    width: 120,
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
])
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<style scoped>

</style>
