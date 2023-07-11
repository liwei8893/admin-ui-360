import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { dateUtil, formatToDateTime } from '@/utils'
import { useApi } from '@/api'

const { remark } = useApi.users

const { data: afterSaleTypeDict } = await useApi.common.getDict('AfterSaleType')

export const ListCrud: Readonly<BasicCrud> = {
  rowSelection: undefined,
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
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
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: remark.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.created_at = formatToDateTime(item.created_at)
      item.updated_at = formatToDateTime(item.updated_at)
    })
  },
  recycleApi: remark.getRecycleList,
  add: {
    show: false,
    api: remark.save,
    auth: ['users:userRemark:save'],
  },
  edit: {
    show: true,
    api: remark.update,
    auth: ['users:userRemark:update'],
  },
  delete: {
    show: false,
    api: remark.deletes,
    auth: ['users:userRemark:delete'],
    realApi: remark.realDeletes,
    realAuth: ['users:userRemark:realDeletes'],
  },
  recovery: {
    show: true,
    api: remark.recoverys,
    auth: ['users:userRemark:recovery'],
  },
  export: {
    show: true,
    url: 'users/userRemark/export',
    auth: ['users:userRemark:export'],
  },
}
export const ListColumns: Readonly<BasicColumn[]> = [
  {
    title: '用户名',
    dataIndex: 'user.user_name',
    formType: 'input',
    search: false,
    width: 120,
  },
  {
    title: '手机号',
    dataIndex: 'user.mobile',
    formType: 'input',
    search: false,
    width: 140,
  },
  {
    title: '平台',
    dataIndex: 'user.platform',
    formType: 'input',
    search: false,
    width: 100,
  },
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入',
    },
  },
  {
    title: '关联用户ID',
    dataIndex: 'user_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入关联用户ID',
    },
  },
  {
    title: '备注类型',
    dataIndex: 'type',
    formType: 'radio',
    search: true,
    rules: {
      required: true,
      message: '请输入备注类型',
    },
    dict: {
      data: [
        {
          label: '常规',
          value: 1,
        },
        {
          label: '售后',
          value: 2,
        },
      ],
      translation: true,
    },
    customRender: ({ record }) => {
      const has = record.type === 1
      const color = has ? 'arcoblue' : 'red'
      const label = has ? '常规' : '售后'
      return (
          <A-Tag color={color} bordered>
            {label}
          </A-Tag>
      )
    },
    control: (val) => {
      return {
        after_sale_type: {
          display: val === 2,
          ...val === 2 && {
            rules: {
              required: true,
              message: '请选择售后类型',
            },
          },
        },
        has_completed: {
          display: val === 2,
        },
      }
    },
  },
  {
    title: '售后类型',
    dataIndex: 'after_sale_type',
    formType: 'radio',
    search: true,
    dict: {
      data: afterSaleTypeDict,
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '售后状态',
    dataIndex: 'has_completed',
    formType: 'radio',
    search: true,
    dict: {
      data: [
        {
          label: '未完成',
          value: 0,
        },
        {
          label: '已完成',
          value: 1,
        },
      ],
      translation: true,
    },
    customRender: ({ record }) => {
      const has = record.has_completed === 1
      const color = has ? 'arcoblue' : 'red'
      const label = has ? '已完成' : '未完成'
      return record.type === 2 && (
          <A-Tag color={color} bordered>
            {label}
          </A-Tag>
      )
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'editor',
    addDefaultValue: '',
    rules: {
      required: true,
      message: '请输入备注',
    },
  },
  {
    title: '创建人ID',
    dataIndex: 'created_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入创建人ID',
    },
  },
  {
    title: '创建人',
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
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'range',
    searchDefaultValue: [dateUtil().startOf('month').format('YYYY-MM-DD'), dateUtil().endOf('month').format('YYYY-MM-DD')],
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: false,
    width: 180,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'range',
    search: false,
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
