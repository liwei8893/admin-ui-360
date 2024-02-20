<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useDictStore } from '@/store'
import { useApi } from '@/api'
import { dateUtil, formatToDateTime } from '@/utils'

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
    params.created_at_time = []
    if (params.created_date?.length === 2) {
      const tmpTime: string[] = []
      tmpTime.push(`${params.created_date[0]} ${params?.created_time?.[0] ?? '00:00:00'}`)
      tmpTime.push(`${params.created_date[1]} ${params?.created_time?.[1] ?? '23:59:59'}`)
      params.created_at_time = tmpTime
    }
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      // item.pay_states = String(item.pay_states)
      // item.pay_type = String(item.pay_type)
      // item.tag_type = String(item.tag_type)
      item.created_at = formatToDateTime(item.created_at)
    })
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
    searchSort: 97,
  },
  {
    title: '课程名称',
    dataIndex: 'shop_name',
    formType: 'input',
    width: 200,
    search: false,
    searchSort: 96,
  },
  {
    title: '课程名称',
    dataIndex: 'shop_id',
    formType: 'select',
    dict: { url: '/course/basis/list', translation: true, props: { label: 'title', value: 'id' } },
    multiple: true,
    width: 200,
    search: true,
    searchSort: 96,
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
    searchSort: 99,
    customRender: ({ record }) => {
      return <span>{record?.users?.mobile ?? ''}</span>
    },
  },
  {
    title: '用户年级',
    dataIndex: 'users_grade_id',
    formType: 'select',
    width: 100,
    search: false,
    dict: { data: dictStore.getGradeDict, translation: true, props: { label: 'title', value: 'key' } },
    customRender: ({ record }) => {
      const gradeMap = dictStore.getGradeDict
      const gradeName = gradeMap.find(item => item.key === String(record?.users?.grade_id))?.title ?? ''
      return <span>{gradeName}</span>
    },
  },
  {
    title: '用户平台',
    dataIndex: 'users_platform',
    formType: 'select',
    searchSort: 89,
    multiple: true,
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
    title: '报名年数',
    dataIndex: 'real_year',
    formType: 'input-number',
    search: false,
    width: 120,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'range',
    hide: false,
    search: false,
    width: 180,
  },
  {
    title: '创建日期',
    dataIndex: 'created_date',
    formType: 'range',
    format: 'YYYY-MM-DD',
    searchDefaultValue: [dateUtil().startOf('month').format('YYYY-MM-DD'), dateUtil().endOf('month').format('YYYY-MM-DD')],
    hide: true,
    search: true,
    width: 180,
    searchSort: 87,
  },
  {
    title: '创建时间',
    dataIndex: 'created_time',
    formType: 'time',
    timeType: 'time-range',
    disableConfirm: true,
    searchDefaultValue: ['00:00:00', '23:59:59'],
    format: 'HH:mm:ss',
    showTime: true,
    hide: true,
    search: true,
    width: 180,
    searchSort: 86,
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
    searchSort: 98,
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
    searchSort: 88,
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
          value: '1',
        },
        {
          label: '管理员赠送',
          value: '6',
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
          value: '1',
        },
        {
          label: 'H5',
          value: '4',
        },
        {
          label: '微信内置H5',
          value: '6',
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
          value: '1',
        },
        {
          label: '暂停',
          value: '0',
        },
        {
          label: '退费',
          value: '2',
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

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
