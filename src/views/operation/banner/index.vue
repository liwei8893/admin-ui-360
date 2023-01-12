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

const { banner } = useApi.operation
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
    params.orderBy = ['sorc', 'id']
    params.orderType = ['desc', 'desc']
  },
  api: banner.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.status = String(item.status)
    })
  },
  add: {
    show: true,
    api: banner.save,
    auth: ['operation:banner:save'],
  },
  edit: {
    show: true,
    api: banner.update,
    auth: ['operation:banner:update'],
  },
  delete: {
    show: true,
    api: banner.deletes,
    auth: ['operation:banner:delete'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '类型',
    dataIndex: 'banner_type_id',
    formType: 'select',
    search: true,
    multiple: false,
    rules: { required: true },
    dict: {
      data: [
        {
          label: 'PC',
          value: 6,
        },
        {
          label: 'H5',
          value: 7,
        },
      ],
      translation: true,
    },
  },
  {
    title: '图片路径',
    dataIndex: 'banner_img',
    formType: 'SelectResource',
    type: 'image',
    rules: { required: true },
    component: { props: { title: '选择资源', mimeType: 'image' } },
    search: false,
  },
  {
    title: '排序',
    dataIndex: 'sorc',
    formType: 'input-number',
    search: false,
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
    title: '修改时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    multiple: false,
    searchDefaultValue: '0',
    dict: {
      data: [
        {
          label: '启用',
          value: '0',
        },
        {
          label: '禁用',
          value: '1',
        },
      ],
      translation: true,
    },
  },
])
</script>

<script lang="tsx">
export default { name: 'operation:banner' }
</script>
