import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { dateUtil, formatToDateTime } from '@/utils'

const dictStore = useDictStore()

export const ListCrud: Readonly<BasicCrud> = {
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.orders.order.getList,
  isDbClickEdit: false,
  operationColumn: true,
  operationWidth: 120,
  operationColumnText: '操作',
  beforeRequest: (params) => {
    params.withOrderGrade = true
    params.withOrderSubject = true
    params.withUsers = true
    params.withSummaryCount = true
    params.withSummaryAdmin = true
    params.noDeleteOrder = true
    params.shop_id = 950
    params.status = 1
    params.orderBy = ['created_at']
    params.orderType = ['desc']
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.status = String(item.status)
      item.created_at = formatToDateTime(item.created_at)
    })
  },
}
export const ListColumns: Readonly<BasicColumn[]> = [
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
    editDisplay: false,
    addDisplay: false,
    customRender: ({ record }) => {
      const platform = record?.users?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
  },
  {
    title: '核单人',
    dataIndex: 'summaryAdminName',
    formType: 'input',
    search: true,
    display: false,
    customRender: ({ record }) => {
      return record?.summary_admin?.nickname ?? ''
    },
    width: 120,
  },
  {
    title: '是否分配',
    dataIndex: 'hasSummaryAdmin',
    formType: 'select',
    search: true,
    hide: true,
    display: false,
    dict: { data: [{ label: '未分配', value: '0' }, { label: '已分配', value: '1' }] },
    width: 120,
  },
  {
    title: '状态',
    dataIndex: 'summary_status',
    formType: 'radio',
    search: true,
    searchDefaultValue: '0',
    dict: { data: [{ label: '未完成', value: '0' }, { label: '已完成', value: '1' }] },
    customRender: ({ record }) => {
      const color = record.summary_status_count ? 'arcoblue' : 'red'
      const label = record.summary_status_count ? '已完成' : '未完成'
      return (
          <A-Tag color={color} bordered>
            {label}
          </A-Tag>
      )
    },
    width: 100,
  },
  {
    title: '核单次数',
    dataIndex: 'summary_count',
    formType: 'input-number',
    width: 100,
    search: true,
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
    search: true,
    searchDefaultValue: [dateUtil().startOf('month').format('YYYY-MM-DD'), dateUtil().endOf('month').format('YYYY-MM-DD')],
    width: 180,
  },
  {
    title: '到期时间',
    dataIndex: 'course_end_time',
    formType: 'input',
    width: 180,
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
]
