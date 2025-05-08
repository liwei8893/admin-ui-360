<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import MaCrud from '@cps/ma-crud/index.vue'

defineOptions({ name: 'crm:shop' })

const { crmShop } = useApi.crm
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
    params.orderType = ['desc']
    params.orderBy = ['id']
  },
  api: crmShop.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.status = String(item.status)
    })
  },
  add: {
    show: true,
    api: crmShop.save,
    auth: ['crm:shop:save'],
  },
  edit: {
    show: true,
    api: crmShop.update,
    auth: ['crm:shop:update'],
  },
  delete: {
    show: true,
    api: crmShop.deletes,
    auth: ['crm:shop:delete'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '商品 ID，自增主键',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入商品 ID，自增主键',
    },
  },
  {
    title: '商品名称',
    dataIndex: 'shop_name',
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入商品名称',
    },
  },
  {
    title: '商品分类',
    dataIndex: 'category_id',
    formType: 'select',
    search: true,
    rules: {
      required: true,
      message: '请输入商品分类',
    },
    dict: {
      name: 'CRMShopCategory',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '商品价格',
    dataIndex: 'price',
    formType: 'input-number',
    search: false,
    rules: {
      required: true,
      message: '请输入商品价格',
    },
    precision: 2,
    min: 0,
  },
  {
    title: '商品描述',
    dataIndex: 'description',
    formType: 'textarea',
    hide: true,
  },
  {
    title: '商品状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    rules: {
      required: true,
      message: '请输入商品状态',
    },
    dict: {
      name: 'data_status',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
    addDefaultValue: '1',
  },
  {
    title: '商品创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  {
    title: '商品信息更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  {
    title: '商品删除时间',
    dataIndex: 'deleted_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
])
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
