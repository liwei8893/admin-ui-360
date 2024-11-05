<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import MaCrud from '@cps/ma-crud/index.vue'

const { commerceCardUsage } = useApi.commerce
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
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
  beforeRequest: (params) => {
    params.withUser = true
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: commerceCardUsage.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  export: {
    show: true,
    url: 'commerce/cardUsage/export',
    auth: ['commerce:cardUsage:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入ID',
    },
  },
  {
    title: '卡号',
    dataIndex: 'card_id',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    rules: {
      required: true,
      message: '请输入卡号',
    },
  },
  {
    title: '用户名',
    dataIndex: 'user.user_name',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '手机号',
    dataIndex: 'mobile',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    customRender: ({ record }) => {
      return record.user?.mobile ?? ''
    },
  },
  {
    title: '使用时间',
    dataIndex: 'created_at',
    formType: 'date',
    search: true,
    addDisplay: false,
    editDisplay: false,
    showTime: true,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
])
</script>

<script lang="tsx">
export default { name: 'commerce:cardUsage' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
