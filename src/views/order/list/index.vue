<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useDictStore } from '@/store'
import { useApi } from '@/api'
import { dateUtil } from '@/utils'

const crudRef = ref()

const crud = reactive<BasicCrud>({
  rowSelection: undefined,
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.orders.order.getList,
  isDbClickEdit: false,
  beforeRequest: (params) => {
    params.withOrderGrade = true
    params.withOrderSubject = true
    params.withUsers = true
    params.withPayment = true
    params.noDeleteOrder = true
    params.orderBy = ['created_at']
    params.orderType = ['desc']
    if (params.created_at?.length === 2) {
      params.created_at_time = params.created_at
      delete params.created_at
    }
  },
  export: { show: true, url: 'order/list/export', auth: ['order:list:export'] },
})

const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: '订单ID',
    dataIndex: 'id',
    formType: 'input',
    hide: false,
    width: 100,
    search: true,
  },
  {
    title: '课程名称',
    dataIndex: 'shop_name',
    formType: 'input',
    width: 200,
    search: true,
  },
  {
    title: '用户名称',
    dataIndex: 'users_user_name',
    formType: 'input',
    width: 130,
    search: false,
    customRender: ({ record }) => {
      return <span>{record?.users?.user_name ?? ''}</span>
    },
  },
  {
    title: '手机号',
    dataIndex: 'users_mobile',
    formType: 'input',
    width: 160,
    search: true,
    customRender: ({ record }) => {
      return <span>{record?.users?.mobile ?? ''}</span>
    },
  },
  {
    title: '用户平台',
    dataIndex: 'users_platform',
    formType: 'select',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    width: 100,
    search: true,
    customRender: ({ record }) => {
      const platform = record?.users?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
  },
  {
    title: '平台编号',
    dataIndex: 'users_old_platform',
    formType: 'input',
    width: 160,
    search: false,
    customRender: ({ record }) => {
      return <span>{record?.users?.old_platform ?? ''}</span>
    },
  },
  {
    title: '有效期(天)',
    dataIndex: 'indate',
    formType: 'input',
    search: false,
    width: 100,
  },
  {
    title: '实际付款金额',
    dataIndex: 'actual_price',
    formType: 'input',
    search: false,
    width: 120,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'range',
    timePickerProps: { defaultValue: ['00:00:00', '23:59:59'] },
    format: 'YYYY-MM-DD HH:mm',
    searchDefaultValue: [dateUtil().startOf('month').format('YYYY-MM-DD HH:mm:ss'), dateUtil().endOf('month').format('YYYY-MM-DD HH:mm:ss')],
    showTime: true,
    hide: false,
    search: true,
    width: 180,
  },
  {
    title: '到期时间',
    dataIndex: 'course_end_time',
    formType: 'input',
    width: 180,
  },
  {
    title: '微信编号',
    dataIndex: 'payment_number',
    formType: 'input',
    width: 200,
    search: true,
    customRender: ({ record }) => {
      return <span>{record?.payment?.map(item => item.payment_number)?.join() ?? ''}</span>
    },
  },
  {
    title: '用户类型',
    dataIndex: 'users_user_type',
    formType: 'select',
    search: true,
    width: 120,
    searchDefaultValue: '1',
    dict: { data: dictStore.getUserTypeDict, translation: true, props: { label: 'title', value: 'key' } },
    customRender: ({ record }) => {
      const userType = record?.users?.user_type
      return <span>{dictStore.getUserTypeDict.find(item => +item.key === +userType)?.title ?? ''}</span>
    },
  },
  {
    title: '支付类型',
    dataIndex: 'pay_type',
    formType: 'select',
    search: true,
    width: 120,
    dict: {
      data: [
        {
          label: '微信',
          code: '1',
        },
        {
          label: '管理员赠送',
          code: '6',
        },
      ],
      translation: true,
    },
  },
  {
    title: '支付终端',
    dataIndex: 'tag_type',
    formType: 'select',
    search: true,
    width: 120,
    dict: {
      data: [
        {
          label: 'PC',
          code: '1',
        },
        {
          label: 'H5',
          code: '4',
        },
        {
          label: '微信内置H5',
          code: '6',
        },
      ],
      translation: true,
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    width: 100,
    dict: {
      data: [
        {
          label: '正常',
          code: '1',
        },
        {
          label: '暂停',
          code: '0',
        },
        {
          label: '退费',
          code: '2',
        },
      ],
      translation: true,
    },
  },
  {
    title: '购买年级',
    dataIndex: 'order_grade',
    formType: 'input',
    width: 100,
    customRender: ({ record }) => {
      return <span>{record?.order_grade?.map(item => item.title)?.join() ?? ''}</span>
    },
  },
  {
    title: '购买科目',
    dataIndex: 'order_subject',
    formType: 'input',
    width: 100,
    customRender: ({ record }) => {
      return <span>{record?.order_subject?.map(item => item.title)?.join() ?? ''}</span>
    },
  },
  {
    title: '付款链接平台',
    dataIndex: 'platform',
    formType: 'input',
    search: false,
    width: 120,
  },
  {
    title: '订单备注',
    dataIndex: 'remark',
    formType: 'input',
    hide: false,
    width: 100,
  },
])
</script>

<script lang="tsx">
export default { name: 'order:list' }
</script>
