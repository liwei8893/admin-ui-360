<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useDictStore } from '@/store'
import { useApi } from '@/api'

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
  api: useApi.sta.orderRenew,
  beforeRequest: (params) => {
  },
  export: { show: true, url: 'sta/orderRenew/export', auth: ['sta:orderRenew'] },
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
  },
  {
    dataIndex: 'indate_start',
    title: '起始日期',
    width: 180,
  },
  {
    dataIndex: 'indate_end',
    title: '截止时间',
    width: 180,
  },
  {
    dataIndex: 'renew_day',
    title: '时长(天)',
    width: 130,
  },
  {
    dataIndex: 'money',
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
      return record.money
    },
  },
  {
    dataIndex: 'status',
    title: '续费类型',
    formType: 'select',
    width: 130,
    search: true,
    dict: {
      data: [
        {
          title: '续费',
          key: '1',
        },
        {
          title: '修改有效期',
          key: '0',
        },
      ],
      translation: true,
      props: { label: 'title', value: 'key' },
    },
    customRender: ({ record }) => {
      const color = ['arcoblue', 'red']
      return (
              <A-Tag color={color[record.status]} bordered>
                  {record.status === 1 ? '续费' : '修改有效期'}
              </A-Tag>
      )
    },
  },
  {
    dataIndex: 'real_year',
    title: '实际续费年数',
    width: 120,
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
        }, {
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
export default { name: 'sta:orderRenew' }
</script>

<style scoped>

</style>
