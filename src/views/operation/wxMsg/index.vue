<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { dateUtil, formatToDateTime } from '@/utils'
import { useApi } from '@/api'

const { wxMsg } = useApi.operation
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
    labelWidth: '220px',
  },
  beforeRequest: (params) => {
    params.orderBy = ['send_time']
    params.orderType = ['desc']
  },
  api: wxMsg.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.status = String(item.status)
      item.send_time = formatToDateTime(item.send_time)
      item.create_time = formatToDateTime(item.create_time)
      item.keyword2 = dateUtil(item.keyword2).format('YYYY-MM-DD HH:mm:ss')
    })
  },
  add: {
    show: true,
    api: wxMsg.save,
    auth: ['operation:wxMsg:save'],
  },
  edit: {
    show: true,
    api: wxMsg.update,
    auth: ['operation:wxMsg:update'],
  },
  delete: {
    show: true,
    api: wxMsg.deletes,
    auth: ['operation:wxMsg:delete'],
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
    rules: {
      required: true,
      message: '请输入',
    },
  },
  {
    title: '模板id',
    dataIndex: 'tmp_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '课程标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 100,
  },
  {
    title: '详细内容(first)',
    dataIndex: 'first',
    formType: 'textarea',
    width: 180,
  },
  {
    title: '课程名称(keyword1)',
    dataIndex: 'keyword1',
    formType: 'input',
    width: 180,
    rules: { required: true },
  },
  {
    title: '上课时间(keyword2)',
    dataIndex: 'keyword2',
    formType: 'date',
    format: 'YYYY-MM-DD HH:mm',
    showTime: true,
    width: 180,
    rules: { required: true },
    customRender: ({ record }) => {
      return dateUtil(record.keyword2).format('YYYY-MM-DD HH:mm')
    },
  },
  {
    title: '上课地点(keyword3)',
    dataIndex: 'keyword3',
    formType: 'input',
    width: 180,
    rules: { required: true },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'textarea',
    width: 180,
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    dict: {
      data: [
        {
          label: '未发送',
          value: '0',
        },
        {
          label: '已发送',
          value: '1',
        },
      ],
      translation: true,
    },
    customRender: ({ record }) => {
      const color = ['red', 'arcoblue']
      const label = ['未发送', '已发送']
      return (
          <A-Tag color={color[record.status]} bordered>
            {label[record.status]}
          </A-Tag>
      )
    },
    width: 100,
  },
  {
    title: '发送时间',
    dataIndex: 'send_time',
    formType: 'date',
    format: 'YYYY-MM-DD HH:mm',
    search: true,
    showTime: true,
    width: 180,
    rules: { required: true },
  },
  {
    title: '创建时间',
    dataIndex: 'create_time',
    formType: 'input',
    display: false,
    width: 180,
  },
])
</script>

<script lang="tsx">
export default { name: 'operation:wxMsg' }
</script>
