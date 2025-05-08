<script setup lang="tsx">
import type { UserInfoType } from '@/types/users.ts'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import MaCrud from '@cps/ma-crud/index.vue'

defineOptions({ name: 'CrmUserShopOrder' })
const { userInfo } = defineProps<{ userInfo: UserInfoType }>()
const { crmShopOrder } = useApi.crm
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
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
    params.user_id = userInfo.id
  },
  api: crmShopOrder.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  add: {
    show: true,
    api: crmShopOrder.save,
    auth: ['crm:shopOrder:save'],
  },
  edit: {
    show: false,
    api: crmShopOrder.update,
    auth: ['crm:shopOrder:update'],
  },
  delete: {
    show: false,
    api: crmShopOrder.deletes,
    auth: ['crm:shopOrder:delete'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '订单ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '商品',
    dataIndex: 'shop_id',
    formType: 'select',
    search: false,
    rules: {
      required: true,
      message: '请输入商品 ID，关联商品表',
    },
    dict: { url: '/crm/shop/list', props: { label: 'shop_name', value: 'id' }, translation: true },
  },
  {
    title: '订单编号',
    dataIndex: 'order_number',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    rules: {
      required: true,
      message: '请输入订单编号，唯一标识',
    },
  },
  {
    title: '订单金额',
    dataIndex: 'amount',
    formType: 'input-number',
    search: false,
    rules: {
      required: true,
      message: '请输入订单金额',
    },
    precision: 2,
    min: 0,
  },
  {
    title: '订单状态',
    dataIndex: 'order_status',
    formType: 'select',
    search: true,
    rules: {
      required: true,
      message: '请输入订单状态，0 - 待付款，1 - 已付款，2 - 已发货，3 - 已完成，4 - 已取消',
    },
    dict: {
      name: 'orderStatus',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '订单类型',
    dataIndex: 'order_type',
    formType: 'select',
    search: true,
    rules: {
      required: true,
      message: '请输入订单类型',
    },
    multiple: false,
    dict: {
      data: [
        {
          label: '虚拟订单',
          value: '1',
        },
        {
          label: '实体订单',
          value: '2',
        },
      ],
      translation: true,
    },
  },
  {
    title: '地址信息',
    dataIndex: 'address_id',
    formType: 'select',
    search: false,
    rules: {
      required: true,
      message: '请输入地址信息',
    },
    dict: { url: '/crm/userAddress/list', params: { user_id: userInfo.id }, props: { label: 'shop_name', value: 'id' }, translation: true },
  },
  {
    title: '物流公司',
    dataIndex: 'logistics_company',
    formType: 'input',
    search: false,
    rules: {
      required: true,
      message: '请输入物流公司',
    },
  },
  {
    title: '物流单号',
    dataIndex: 'tracking_number',
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入物流单号',
    },
  },
  {
    title: '订单备注',
    dataIndex: 'order_note',
    formType: 'textarea',
    search: false,
    hide: true,
  },
  {
    title: '创建人',
    dataIndex: 'created_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    rules: {
      required: true,
      message: '请输入创建人',
    },
  },
  {
    title: '订单创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  {
    title: '订单信息更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  {
    title: '订单删除时间',
    dataIndex: 'deleted_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
])
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
