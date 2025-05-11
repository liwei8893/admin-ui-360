<script setup lang="tsx">
import type { UserInfoType } from '@/types/users.ts'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import Edit from '@/views/crm/user/components/ShopOrder/Edit.vue'
import MaCrud from '@cps/ma-crud/index.vue'
import OnlineSchool from '@/views/crm/user/components/ShopOrder/OnlineSchool.vue'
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


const serachForm=ref({});//查询表单对象
const columns = reactive<BasicColumn[]>([
  // {
  //   title: '订单ID',
  //   dataIndex: 'id',
  //   formType: 'input',
  //   hide: true,
  // },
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
  // {
  //   title: '地址信息',
  //   dataIndex: 'address_id',
  //   formType: 'select',
  //   search: false,
  //   customRender: ({ record }) => {
  //     return (
  //       <div class="select-all">
  //         {record.address?.province}
  //         {record.address?.city}
  //         {record.address?.area}
  //         {record.address?.detail_address}
  //       </div>
  //     )
  //   },
  // },
  // {
  //   title: '物流公司',
  //   dataIndex: 'logistics_company',
  //   formType: 'input',
  //   search: false,
  // },
  // {
  //   title: '物流单号',
  //   dataIndex: 'tracking_number',
  //   formType: 'input',
  //   search: true,
  // },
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
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  // {
  //   title: '更新时间',
  //   dataIndex: 'updated_at',
  //   formType: 'date',
  //   addDisplay: false,
  //   editDisplay: false,
  //   hide: true,
  //   showTime: true,
  // },
  {
    title: '删除时间',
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
  <div class="ma-content-block justify-between p-4">
    <!-- 查询条件-->
    <div>
      <a-form
        :style="{ width: '100%', height: '50px' }"
        direction="vertical"
        auto-label-width
      >
        <a-row>
          <a-col :span="5">
            <a-form-item field="name" label="商品名称">
              <a-input v-model="serachForm.name" placeholder="" />
            </a-form-item>
          </a-col>
          &nbsp;
          <a-col :span="8">
            <a-form-item field="name" label="下单日期">
              <a-range-picker
                style="width: 360px; margin: 0 24px 24px 0"
                show-time
                :time-picker-props="{ defaultValue: ['00:00:00', '09:09:06'] }"
                format="YYYY-MM-DD"
              />
            </a-form-item>
          </a-col>

          <a-col :span="10" style="margin-left: auto">
            <a-button
              >清空
              <template #icon>
                <icon-delete />
              </template>
            </a-button>
            <a-button type="primary"
              >查询
              <template #icon>
                <icon-search />
              </template>
            </a-button>
            &nbsp;
            <a-button type="primary" @click="handleAdd"
              >新增
              <template #icon>
                <icon-plus />
              </template>
            </a-button>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <!-- 表格-->
    <div class="table-line">
      <a-table
        :columns="columns"
        :data="data"
        :bordered="{ wrapper: true, cell: true }"
        :virtual-list-props="{ height: 200 }"
      />
    </div>
    <OnlineSchool></OnlineSchool>
    <!-- <MaCrud ref="crudRef" :crud="crud" :columns="columns">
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
    </MaCrud> -->
    <Edit ref="editRef" @refresh="handleRefresh" />
  </div>
</template>
<style scoped>
.table-line
{
  padding-bottom: 50px;;
  border-bottom: 8px solid #F8F8F8;
}
</style>