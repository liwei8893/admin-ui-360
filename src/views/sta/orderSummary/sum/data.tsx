import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { dateUtil } from '@/utils'
import { useApi } from '@/api'

const { orderSummarySum } = useApi.sta

export const ListCrud: Readonly<BasicCrud> = {
  rowSelection: undefined,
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
  beforeRequest: (params) => {
  },
  api: orderSummarySum,
  export: {
    show: true,
    url: 'sta/orderSummarySum/export',
    auth: ['sta:orderSummarySum:sum'],
  },
}

export const ListColumns: Readonly<BasicColumn[]> = [
  {
    title: '核单人ID',
    dataIndex: 'created_id',
    formType: 'input',
    width: 160,
    search: true,
  },
  {
    title: '核单人',
    dataIndex: 'created_name',
    formType: 'input',
    width: 160,
    search: true,
    searchSort: 99,
    customRender: ({ record }) => {
      return record.admin_user?.nickname ?? ''
    },
  },
  {
    title: '数量',
    dataIndex: 'count',
    formType: 'input',
    width: 160,
    search: true,
  },
  {
    title: '核单时间',
    dataIndex: 'created_at',
    formType: 'range',
    searchDefaultValue: [dateUtil().startOf('month').format('YYYY-MM-DD'), dateUtil().endOf('month').format('YYYY-MM-DD')],
    addDisplay: false,
    editDisplay: false,
    hide: true,
    search: true,
    width: 170,
  },
]
