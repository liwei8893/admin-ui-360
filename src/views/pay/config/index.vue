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
  beforeRequest: (params) => {
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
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
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入备注',
    },
  },
  {
    title: 'APP_APPID',
    dataIndex: 'app_id',
    formType: 'input',
    search: false,
  },
  {
    title: '公众号APPID',
    dataIndex: 'mp_app_id',
    formType: 'input',
    search: false,
  },
  {
    title: '小程序APPID',
    dataIndex: 'mini_app_id',
    formType: 'input',
    search: false,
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
    title: '商户秘钥v2',
    dataIndex: 'key',
    formType: 'input',
    search: false,
    rules: {
      required: true,
      message: '请输入v2商户秘钥',
    },
  },
  {
    title: '商户秘钥v3',
    dataIndex: 'mch_secret_key',
    formType: 'input',
    search: false,
    rules: {
      required: true,
      message: '请输入商户秘钥 API v3 密钥',
    },
  },
  {
    title: '商户私钥API证书',
    dataIndex: 'mch_secret_cert',
    formType: 'input',
    search: false,
    rules: {
      required: true,
      message: '请输入商户私钥API证书 PRIVATE KEY',
    },
  },
  {
    title: '商户公钥证书路径',
    dataIndex: 'mch_public_cert_path',
    formType: 'input',
    search: false,
    rules: {
      required: true,
      message: '请输入商户公钥证书路径API证书 CERTIFICATE',
    },
  },

])
</script>

<script lang="tsx">
export default { name: 'pay:config' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
