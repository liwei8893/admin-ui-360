<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToDateTime } from '@/utils'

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
  api: useApi.sta.orderRefund,
  beforeRequest: (params) => {
  },
  export: { show: true, url: 'sta/orderRefund/export', auth: ['sta:orderRefund'] },
})
const columns = reactive<BasicColumn[]>([
  {
    dataIndex: 'user_name',
    title: '学员姓名',
    width: 130,
    customRender: ({ record }) => {
      return record.users.user_name
    },
  },
  {
    dataIndex: 'mobile',
    title: '手机号',
    formType: 'input',
    search: true,
    width: 130,
    customRender: ({ record }) => {
      return record.users.mobile
    },
  },
  {
    dataIndex: 'platform',
    title: '平台编号',
    formType: 'select',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    width: 120,
    search: true,
    customRender: ({ record }) => {
      const platform = record?.users?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
  },
  {
    dataIndex: 'order.shop_name',
    title: '购买课程',
    width: 180,
  },
  {
    dataIndex: 'created_at',
    title: '下单时间',
    formType: 'range',
    search: true,
    width: 180,
    customRender: ({ record }) => {
      return formatToDateTime(record.order?.created_at)
    },
  },
  {
    dataIndex: 'course_end_time',
    title: '截止时间',
    width: 180,
    customRender: ({ record }) => {
      return record.order?.course_end_time
    },
  },
  {
    dataIndex: 'create_at',
    title: '退费时间',
    width: 180,
  },
  {
    dataIndex: 'indate',
    title: '时长(天)',
    width: 130,
    customRender: ({ record }) => {
      return record.order?.indate
    },
  },
  {
    dataIndex: 'actual_price',
    formType: 'select',
    title: '付款金额',
    width: 130,
    search: true,
    dict: {
      data: [
        {
          title: '已付款',
          key: '1',
        },
        {
          title: '未付款',
          key: '0',
        },
      ],
      translation: true,
      props: { label: 'title', value: 'key' },
    },
    customRender: ({ record }) => {
      return record.order?.actual_price
    },
  },
  {
    dataIndex: 'money',
    formType: 'select',
    title: '退费金额',
    width: 130,
    search: true,
    dict: {
      data: [
        {
          title: '有金额',
          key: '1',
        },
        {
          title: '无金额',
          key: '0',
        },
      ],
      translation: true,
      props: { label: 'title', value: 'key' },
    },
    customRender: ({ record }) => {
      return record.money
    },
  },
  {
    dataIndex: 'real_year',
    title: '实际报名年数',
    width: 120,
    customRender: ({ record }) => {
      return record.order?.real_year
    },
  },
  {
    dataIndex: 'remark',
    title: '备注',
    width: 130,
  },
  {
    dataIndex: 'order_grade',
    title: '购买年级',
    width: 120,
    customRender: ({ record }) => {
      return record.order?.order_grade?.map(item => item.title)?.join() ?? ''
    },
  },
  {
    dataIndex: 'order_subject',
    title: '购买科目',
    width: 120,
    customRender: ({ record }) => {
      return record.order?.order_subject?.map(item => item.title)?.join() ?? ''
    },
  },
  {
    dataIndex: 'vip_type',
    title: '会员类型',
    formType: 'select',
    width: 120,
    hide: true,
    search: true,
    dict: {
      data: [
        {
          title: '全部',
          key: '0',
        },
        {
          title: '超级会员',
          key: '2',
        },
      ],
      translation: true,
      props: { label: 'title', value: 'key' },
    },
  },
])
</script>

<script lang="tsx">
export default { name: 'sta:orderRefund' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<style scoped>

</style>
