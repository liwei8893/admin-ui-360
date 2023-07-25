import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useDictStore } from '@/store'
import { dateUtil, formatToDateTime } from '@/utils'
import { useApi } from '@/api'

const { orderSummary } = useApi.orders

export const ListCrud: Readonly<BasicCrud> = {
  rowSelection: undefined,
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 140,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
    isFull: true,
  },
  beforeRequest: (params) => {
    params.withUser = true
    params.withAdminUser = true
    params.orderBy = ['created_at', 'user_id']
    params.orderType = ['desc', 'asc']
  },
  api: orderSummary.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.has_wechat = String(item.has_wechat)
      item.has_connect = String(item.has_connect)
      item.status = String(item.status)
      item.created_at = formatToDateTime(item.created_at)
      item.updated_at = formatToDateTime(item.updated_at)
    })
  },
  recycleApi: orderSummary.getRecycleList,
  add: {
    show: false,
    api: orderSummary.save,
    auth: ['order:summary:save'],
  },
  edit: {
    show: true,
    api: orderSummary.update,
    auth: ['order:summary:update'],
  },
  delete: {
    show: true,
    api: orderSummary.deletes,
    auth: ['order:summary:delete'],
    realApi: orderSummary.realDeletes,
    realAuth: ['order:summary:realDeletes'],
  },
  recovery: {
    show: false,
    api: orderSummary.recoverys,
    auth: ['order:summary:recovery'],
  },
  export: {
    show: true,
    url: 'order/summary/export',
    auth: ['order:summary:export'],
  },
}
const dictStore = useDictStore()
const statusDict = [{ label: '是', value: '1' }, { label: '否', value: '0' }]
export const ListColumns: Readonly<BasicColumn[]> = [
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '用户名称',
    dataIndex: 'user_user_name',
    formType: 'input',
    width: 130,
    search: false,
    editReadonly: true,
    editDefaultValue: (record) => {
      return record?.user?.user_name ?? ''
    },
    customRender: ({ record }) => {
      return record?.user?.user_name ?? ''
    },
  },
  {
    title: '手机号',
    dataIndex: 'user_mobile',
    formType: 'input',
    width: 160,
    search: true,
    searchSort: 99,
    editReadonly: true,
    editDefaultValue: (record) => {
      return record?.user?.mobile ?? ''
    },
    customRender: ({ record }) => {
      return record?.user?.mobile ?? ''
    },
  },
  {
    title: '用户平台',
    dataIndex: 'user_platform',
    formType: 'select',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    width: 100,
    search: true,
    editDisplay: false,
    addDisplay: false,
    customRender: ({ record }) => {
      const platform = record?.user?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
  },
  {
    title: '用户分类',
    dataIndex: 'level',
    formType: 'radio',
    dict: { name: 'userLevel', props: { label: 'title', value: 'key' }, translation: true },
    search: true,
    rules: {
      required: true,
      message: '请输入用户等级',
    },
  },
  {
    title: '核单类型',
    dataIndex: 'type',
    formType: 'radio',
    dict: { data: [{ label: '电话核单', value: 1 }, { label: '微信核单', value: 2 }], translation: true },
    search: true,
    rules: {
      required: true,
      message: '请选择核单类型',
    },
    control: (val) => {
      return {
        has_wechat: { display: val === 1 },
        has_connect: { display: val === 1 },
      }
    },
  },
  {
    title: '添加微信',
    dataIndex: 'has_wechat',
    formType: 'radio',
    dict: { data: statusDict, translation: true },
    search: true,
    rules: {
      required: true,
      message: '请输入是否添加微信',
    },
    customRender: ({ record }) => {
      const has = record.has_wechat === '1'
      const color = has ? 'arcoblue' : 'red'
      const label = has ? statusDict[0].label : statusDict[1].label
      return (
              <A-Tag color={color} bordered>
                  {label}
              </A-Tag>
      )
    },
  },
  {
    title: '接通电话',
    dataIndex: 'has_connect',
    formType: 'radio',
    dict: { data: statusDict, translation: true },
    autocomplete: 'off',
    search: true,
    rules: {
      required: true,
      message: '请输入是否接通电话',
    },
    customRender: ({ record }) => {
      const has = record.has_connect === '1'
      const color = has ? 'arcoblue' : 'red'
      const label = has ? statusDict[0].label : statusDict[1].label
      return (
              <A-Tag color={color} bordered>
                  {label}
              </A-Tag>
      )
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'radio',
    search: true,
    dict: { data: [{ label: '未完成', value: '0' }, { label: '已完成', value: '1' }] },
    customRender: ({ record }) => {
      const color = record.status === '1' ? 'arcoblue' : 'red'
      const label = record.status === '1' ? '已完成' : '未完成'
      return (
          <A-Tag color={color} bordered>
            {label}
          </A-Tag>
      )
    },
    width: 100,
  },
  {
    title: '备注',
    dataIndex: 'content',
    formType: 'editor',
    hide: false,
  },
  {
    title: '核单人ID',
    dataIndex: 'created_id',
    formType: 'input',
    width: 160,
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    searchSort: 99,
  },
  {
    title: '核单人',
    dataIndex: 'created_name',
    formType: 'input',
    width: 160,
    search: true,
    addDisplay: false,
    editDisplay: false,
    searchSort: 99,
    customRender: ({ record }) => {
      return record.admin_user?.nickname ?? ''
    },
  },
  {
    title: '核单时间',
    dataIndex: 'created_at',
    formType: 'range',
    searchDefaultValue: [dateUtil().startOf('month').format('YYYY-MM-DD'), dateUtil().endOf('month').format('YYYY-MM-DD')],
    addDisplay: false,
    editDisplay: false,
    hide: false,
    search: true,
    width: 180,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    width: 180,
  },
  {
    title: '删除时间',
    dataIndex: 'deleted_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
]
