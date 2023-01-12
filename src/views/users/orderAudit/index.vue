<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { dateUtil, formatToDateTime } from '@/utils'
import { useApi } from '@/api'
const { audit } = useApi.orders
const crudRef = ref<InstanceType<typeof MaCrud>>()
const crud = reactive<BasicCrud>({
  rowSelection: false,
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
  },
  api: audit.orderList,
  afterRequest: (data) => {
    data.forEach((item) => {})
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
    title: '状态',
    dataIndex: 'audit_status',
    formType: 'select',
    search: true,
    multiple: false,
    dict: {
      data: [
        {
          label: '待审核',
          value: '1',
        },
        {
          label: '通过',
          value: '0',
        },
        {
          label: '不通过',
          value: '2',
        },
      ],
      translation: true,
    },
  },
  {
    title: '原因',
    dataIndex: 'cause_text',
    formType: 'input',
    search: true,
    display: false,
  },
  {
    title: '用户姓名',
    dataIndex: 'users.user_name',
    formType: 'input',
    search: true,
    display: false,
  },
  {
    title: '手机号',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
    display: false,
    width: 140,
  },
  {
    title: '档案编号',
    dataIndex: 'users.old_platform',
    formType: 'input',
    search: true,
    display: false,
    width: 140,
  },
  {
    title: '提交日期',
    dataIndex: 'created_at',
    formType: 'input',
    search: true,
    display: false,
    width: 170,
    customRender: ({ record }) => {
      return formatToDateTime(record.created_at)
    },
  },
  {
    title: '提交人',
    dataIndex: 'created_name',
    formType: 'input',
    search: true,
    display: false,
    width: 140,
  },
  {
    title: '课程名称',
    dataIndex: 'course.title',
    formType: 'input',
    search: false,
    display: false,
    width: 200,
  },
  {
    title: '有效期',
    dataIndex: 'course_end_time',
    formType: 'input',
    search: false,
    display: false,
    width: 200,
  },
  {
    title: '购买年级',
    dataIndex: 'created_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '购买科目',
    dataIndex: 'updated_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '付款金额',
    dataIndex: 'actual_price',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
])
</script>

<style scoped>

</style>
