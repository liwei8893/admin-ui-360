<script setup lang="tsx">
import type { SelectOptionData } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import type { ShopOrderItem } from '@/api/crm/crmShopOrder.ts'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'

defineOptions({ name: 'crm:shopOrder' })

const { crmShopOrder } = useApi.crm
const dictStore = useDictStore()
const crudRef = ref<InstanceType<typeof MaCrud>>()

const shopOptions = ref<SelectOptionData>([])
async function getShopOptions() {
  const { data } = await useApi.crm.crmShop.list()
  shopOptions.value = data.map(item => ({
    ...item,
    label: `${item.shop_name}-${item.price}元`,
    value: item.id,
  }))
}
onMounted(() => {
  getShopOptions()
})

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
    params.withAddress = true
    params.withShop = true
    params.withAdmin = true
    params.withUser = true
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
    title: '用户名称',
    dataIndex: 'user.user_name',
  },
  {
    title: '手机号',
    dataIndex: 'user.mobile',
    width: 120,
  },
  {
    title: '平台编号',
    dataIndex: 'user.platform',
  },
  {
    title: '订单ID',
    dataIndex: 'id',
    formType: 'input',
    hide: true,
  },
  {
    title: '商品',
    dataIndex: 'shop_id',
    formType: 'select',
    search: true,
    dict: {
      data: shopOptions,
      props: { label: 'label', value: 'value' },
      translation: true,
    },
    customRender: ({ record }) => {
      return (
        <span>{record.shop?.shop_name}</span>
      )
    },
  },
  {
    title: '订单编号',
    dataIndex: 'order_number',
    formType: 'input',
    search: false,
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
    dict: { name: 'CRMOrderStatus', props: { label: 'title', value: 'key' }, translation: true },
  },
  {
    title: '任务类型',
    dataIndex: 'task_type',
    formType: 'select',
    search: true,
    rules: { required: true, message: '请输入订单类型' },
    multiple: false,
    dict: { data: dictStore.getDict?.CRMTaskType, props: { label: 'title', value: 'key' }, translation: true },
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
  {
    title: '客户级别',
    dataIndex: 'customer_level',
    formType: 'select',
    search: true,
    dict: { data: dictStore.getDict?.CustomerLevel, props: { label: 'title', value: 'key' }, translation: true },
  },
])

const auditVisible = ref(false)
const audit_comment = ref('')
const currentRecord = ref<ShopOrderItem>()
const loading = ref(false)
function handleAuditOpen(record: ShopOrderItem) {
  currentRecord.value = record
  auditVisible.value = true
}
function handleAuditClose() {
  auditVisible.value = false
}
async function handleAudit(status: number) {
  if (!currentRecord.value)
    return
  if (status === 9 && !audit_comment.value) {
    Message.info('请输入拒绝原因!')
    return
  }
  loading.value = true
  try {
    await crmShopOrder.audit(currentRecord.value.id, {
      order_status: status,
      audit_comment: audit_comment.value,
    })
    Message.success('审核成功!')
    auditVisible.value = false
    await crudRef.value?.refresh()
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link v-if="record.order_status === 8" v-auth="['crm:shopOrder:audit']" @click="handleAuditOpen(record)">
          审核
        </a-link>
      </template>
    </MaCrud>
    <a-modal v-model:visible="auditVisible" title="请输入原因" modal-class="w-full md:w-[600px]">
      <a-textarea v-model="audit_comment" auto-size placeholder="请输入原因" />
      <template #footer>
        <a-button @click="handleAuditClose">
          取消
        </a-button>
        <a-button type="primary" status="danger" :loading="loading" @click="handleAudit(9)">
          拒绝
        </a-button>
        <a-button type="primary" :loading="loading" @click="handleAudit(7)">
          通过
        </a-button>
      </template>
    </a-modal>
  </div>
</template>
