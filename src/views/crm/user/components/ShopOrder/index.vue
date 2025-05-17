<script setup lang="tsx">
import type { CrmShopOrderGetListParams } from '@/api/crm/crmShopOrder.ts'
import type { UserInfoType } from '@/types/users.ts'
import type { TableColumnData } from '@arco-design/web-vue'
import { useApi } from '@/api'
import Edit from '@/views/crm/user/components/ShopOrder/Edit.vue'
import OnlineSchool from '@/views/crm/user/components/ShopOrder/OnlineSchool.vue'

defineOptions({ name: 'CrmUserShopOrder' })
const { userInfo } = defineProps<{ userInfo: UserInfoType }>()
const { crmShopOrder } = useApi.crm
const dictStore = useDictStore()

const initForm: CrmShopOrderGetListParams = {
  user_id: userInfo.id,
  withAddress: true,
  withShop: true,
  withAdmin: true,
  page: 1,
  pageSize: 10,
  orderBy: ['id'],
  orderType: ['desc'],
}
const { form, reset } = useForm(form => crmShopOrder.getList(form), {
  initialForm: initForm,
})
const { data, page, total, send } = usePagination((page, pageSize) => crmShopOrder.getList({
  ...form.value,
  page,
  pageSize,
}), {
  initialData: {
    items: [],
    data: {
      pageInfo: {
        total: 0,
      },
    },
  },
  total: response => response.data.pageInfo.total,
  data: response => response.data.items,
  initialPage: 1,
  initialPageSize: 10,
})
function handleReset() {
  reset()
  send()
}
function handlePageChange(value: number) {
  page.value = value
}
const columns: TableColumnData[] = [
  {
    title: '商品',
    dataIndex: 'shop.shop_name',
  },
  {
    title: '订单编号',
    dataIndex: 'order_number',
    width: 160,
  },
  {
    title: '订单金额',
    dataIndex: 'amount',
  },
  {
    title: '订单状态',
    dataIndex: 'order_status',
    render: ({ record }) => {
      const status = dictStore.getDict?.CRMOrderStatus.getTitle(record.order_status)
      if (record.order_status === 9) {
        return (
          <div>
            <span>{status}</span>
            <a-tooltip content={record.audit_comment}>
              <icon-question-circle ml-2 text-red cursor-pointer />
            </a-tooltip>
          </div>
        )
      }
      return <span>{status}</span>
    },
  },
  {
    title: '订单备注',
    dataIndex: 'order_note',
  },
  {
    title: '创建人',
    dataIndex: 'admin.nickname',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '操作',
    dataIndex: 'action',
    width: 120,
    render: ({ record }) => {
      return (
        <div class="flex-center">
          <a-link onClick={() => handleEdit(record)}>
            编辑
          </a-link>
        </div>
      )
    },
  },
]
const editRef = useTemplateRef('editRef')
function handleAdd() {
  editRef.value?.open()
}
function handleEdit(record: any) {
  editRef.value?.open(record)
}
function handleRefresh() {
  send()
}
</script>

<template>
  <div class="p-4">
    <!-- 查询条件 -->
    <div>
      <a-form
        direction="inline"
        auto-label-width
        :model="form"
      >
        <a-row :gutter="12">
          <a-col :span="6">
            <a-form-item field="name" label="商品名称">
              <a-input v-model="form.shop_id" placeholder="" />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item field="name" label="下单日期">
              <a-range-picker
                v-model="form.created_at"
                show-time
                :time-picker-props="{ defaultValue: ['00:00:00', '09:09:06'] }"
                format="YYYY-MM-DD"
              />
            </a-form-item>
          </a-col>
          <a-col :span="10">
            <a-button
              @click="handleReset"
            >
              清空
              <template #icon>
                <icon-delete />
              </template>
            </a-button>
            <a-button type="primary" @click="send()">
              查询
              <template #icon>
                <icon-search />
              </template>
            </a-button>
            <a-button type="primary" class="ml-4" @click="handleAdd">
              新增
              <template #icon>
                <icon-plus />
              </template>
            </a-button>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <!-- 表格 -->
    <div class="border-b-8 border-#f8f8f8 pb-8">
      <a-table
        :columns="columns"
        :data="data"
        :bordered="{ wrapper: true, cell: true }"
        :virtual-list-props="{ height: 200 }"
        :pagination="{ current: page, total }"
        @page-change="handlePageChange"
      />
    </div>
    <OnlineSchool />
    <Edit ref="editRef" @refresh="handleRefresh" />
  </div>
</template>

<style scoped>
</style>
