<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'

const { payConfig } = useApi.pay
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  beforeRequest: (params) => {},
  api: payConfig.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  recycleApi: payConfig.getRecycleList,
  add: {
    show: true,
    api: payConfig.save,
    auth: ['pay:config:save'],
  },
  edit: {
    show: true,
    api: payConfig.update,
    auth: ['pay:config:update'],
  },
  delete: {
    show: true,
    api: payConfig.deletes,
    auth: ['pay:config:delete'],
    realApi: payConfig.realDeletes,
    realAuth: ['pay:config:realDeletes'],
  },
  recovery: {
    show: true,
    api: payConfig.recoverys,
    auth: ['pay:config:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    width: 100,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'textarea',
    search: true,
    rules: {
      required: true,
      message: '请输入备注',
    },
    width: 180,
  },
  {
    title: 'APPID',
    dataIndex: 'appid',
    formType: 'input',
    search: true,
  },
  {
    title: '公众号ID',
    dataIndex: 'app_id',
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入公众号 APPID',
    },
  },
  {
    title: '小程序ID',
    dataIndex: 'miniapp_id',
    formType: 'input',
    search: true,
  },
  {
    title: '商户号',
    dataIndex: 'mch_id',
    formType: 'input-number',
    search: true,
    rules: {
      required: true,
      message: '请输入商户号',
    },
  },
  {
    title: '商户秘钥',
    dataIndex: 'key',
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入商户秘钥',
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '删除时间',
    dataIndex: 'deleted_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
])
</script>

<script lang="tsx">
export default { name: 'pay:config' }
</script>
