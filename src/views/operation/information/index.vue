<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'

const { information } = useApi.operation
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
    isFull: true,
  },
  beforeRequest: (params) => {
    params.withInformationType = true
  },
  api: information.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.status = String(item.status)
    })
  },
  add: {
    show: true,
    api: information.save,
    auth: ['operation:information:save'],
  },
  edit: {
    show: true,
    api: information.update,
    auth: ['operation:information:update'],
  },
  delete: {
    show: true,
    api: information.deletes,
    auth: ['operation:information:delete'],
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
  },
  {
    title: '资讯分类',
    dataIndex: 'classify_id',
    formType: 'select',
    search: true,
    customRender: ({ record }) => {
      return record.information_type?.name ?? record.classify_id
    },
    dict: { url: 'operation/informationType/getDict', props: { label: 'title', value: 'key' }, translation: true },
    rules: { required: true, message: '资讯分类必填' },
  },
  {
    title: '资讯标题',
    dataIndex: 'information_title',
    formType: 'input',
    search: true,
    width: 190,
    rules: { required: true, message: '资讯标题必填' },
  },
  {
    title: '资讯图片',
    dataIndex: 'picture',
    formType: 'SelectResource',
    type: 'image',
    component: { props: { title: '选择资源', mimeType: 'image' } },
    search: false,
    width: 130,
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    dict: {
      data: [
        {
          label: '已发布',
          value: '1',
        },
        {
          label: '未发布',
          value: '2',
        },
      ],
      translation: true,
    },
    search: true,
  },
  {
    title: '摘要',
    dataIndex: 'abstract',
    formType: 'textarea',
    search: true,
    width: 190,
  },
  {
    title: '资讯来源',
    dataIndex: 'source',
    formType: 'input',
    search: true,
    width: 190,
  },
  {
    title: '资讯内容',
    dataIndex: 'content',
    formType: 'editor',
    search: true,
    width: 190,
    rules: { required: true, message: '资讯来源必填' },
  },
  {
    title: '创建人',
    dataIndex: 'created_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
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
    title: '点击率',
    dataIndex: 'click_rate',
    formType: 'input-number',
    search: true,
  },
])
</script>

<script lang="tsx">
export default { name: 'operation:information' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
