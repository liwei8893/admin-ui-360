<script setup lang="tsx">
import type { UserInfoType } from '@/types/users.ts'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import Edit from '@/views/crm/user/components/ShopOrder/Edit.vue'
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
    params.withAddress = true
    params.withShop = true
    params.withAdmin = true
  },
  api: crmShopOrder.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.amount = Number(item.amount)
    })
  },
  add: {
    show: false,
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
    hide: true,
  },
  {
    title: '商品',
    dataIndex: 'shop.shop_name',
    formType: 'select',
    search: false,
  },
  {
    title: '订单编号',
    dataIndex: 'order_number',
    formType: 'input',
    search: true,
    width: 150,
  },
  {
    title: '订单金额',
    dataIndex: 'amount',
    formType: 'input-number',
    search: false,
    precision: 2,
    min: 0,
  },
  {
    title: '订单状态',
    dataIndex: 'order_status',
    formType: 'select',
    search: true,
    dict: {
      name: 'CRMOrderStatus',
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
          value: 1,
        },
        {
          label: '实体订单',
          value: 2,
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
    customRender: ({ record }) => {
      return (
        <div class="select-all">
          {record.address?.province}
          {record.address?.city}
          {record.address?.area}
          {record.address?.detail_address}
        </div>
      )
    },
  },
  {
    title: '物流公司',
    dataIndex: 'logistics_company',
    formType: 'input',
    search: false,
  },
  {
    title: '物流单号',
    dataIndex: 'tracking_number',
    formType: 'input',
    search: true,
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
    dataIndex: 'admin.nickname',
    formType: 'input',
    search: false,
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

const editRef = useTemplateRef('editRef')
function handleAdd() {
  editRef.value?.open()
}
function handleEdit(record: any) {
  editRef.value?.open(record)
}
function handleRefresh() {
  crudRef.value?.refresh()
}
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #tableBeforeButtons>
        <a-button
          v-auth="['crm:shopOrder:save']"
          type="primary"
          class="mt-2 w-full lg:mt-0 lg:w-auto"
          @click="handleAdd"
        >
          <icon-plus />
          新增
        </a-button>
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-button
          v-auth="['crm:shopOrder:update']"
          type="text"
          @click="handleEdit(record)"
        >
          <icon-edit />
          编辑
        </a-button>
      </template>
    </MaCrud>
    <Edit ref="editRef" @refresh="handleRefresh" />
  </div>
</template>
