<script setup lang="tsx">
import type { SelectOptionData, TableColumnData } from '@arco-design/web-vue'
import { useApi } from '@/api'

defineOptions({ name: 'crm:transform' })

const dictStore = useDictStore()
const selectedKeys = ref(['1'])

const shopOptions = ref<SelectOptionData>([])
const { onSuccess: onShopOptions } = useRequest(() => useApi.crm.crmShop.list())
onShopOptions(({ data }) => {
  shopOptions.value = data.data.map(item => ({
    ...item,
    label: `${item.shop_name}-${item.price}元`,
    value: item.id,
  }))
})

const reportTypeOptions = ref([
  { label: '总个人统计', value: '1' },
  { label: '总小组统计', value: '2' },
  { label: '总区统计', value: '3' },
])
const columns: TableColumnData[] = reactive([
  { title: '平台', dataIndex: 'platform', render: ({ record }) => dictStore.getPlatformDict.find(item => item.key === record.platform)?.title ?? '' },
  { title: '组', dataIndex: 'user_group', render: ({ record }) => dictStore.getDict?.CRMUserGroup.getTitle(record.user_group) },
  { title: '员工', dataIndex: 'nickname' },
  { title: '任务类型', dataIndex: 'task_type', render: ({ record }) => dictStore.getDict?.CRMTaskType.getTitle(record.task_type) },
  { title: '任务数量', dataIndex: 'user_count' },
  { title: '已处理数量', dataIndex: 'contacted_user_count' },
  { title: '未处理数量', dataIndex: 'uncontacted_user_count' },
  { title: '下单数', dataIndex: 'order_count' },
  { title: '下单金额', dataIndex: 'order_amount' },
  { title: '通过单', dataIndex: 'pass_count' },
  { title: '通过金额', dataIndex: 'pass_amount' },
  { title: '下单率', dataIndex: 'pass_rate' },
])
const initForm = {
  created_at: [],
  order_status: undefined,
  task_type: undefined,
  shop_id: undefined,
  amount: [],
  platform: undefined,
  user_group: undefined,
}
const { form: searchForm, reset: searchFormReset } = useForm(form => useApi.crm.crmStudyRecord.getList(form), {
  initialForm: initForm,
})
const { data, page, total, send, loading } = usePagination(
  (page, pageSize) => useApi.crm.sta.getConversionStaByPersonal({ ...searchForm.value, page, pageSize }),
  {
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
  },
)
function handleReset() {
  searchFormReset()
  page.value = 1
  send()
}
</script>

<template>
  <div class="ma-content-block flex justify-between p-4">
    <div class="h-full w-2/12 p-2 shadow divide-y">
      <div class="flex-center pb-2 text-lg font-500">
        统计维度
      </div>
      <a-menu v-model:selected-keys="selectedKeys" mode="vertical">
        <a-menu-item v-for="item in reportTypeOptions" :key="item.value">
          {{ item.label }}
        </a-menu-item>
      </a-menu>
    </div>
    <div class="ml-4 w-10/12">
      <a-form :model="searchForm">
        <a-row>
          <a-col :span="8">
            <a-form-item field="created_at" label="统计时间(截止)" label-col-flex="100px">
              <a-range-picker v-model="searchForm.created_at" format="YYYY-MM-DD" />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="order_status" label="订单状态" label-col-flex="60px">
              <a-select v-model="searchForm.order_status" :options="dictStore.getDict?.CRMOrderStatus.toOption()" placeholder="请选择订单状态" allow-clear />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="task_type" label="任务类型" label-col-flex="60px">
              <a-select v-model="searchForm.task_type" :options="dictStore.getDict?.CRMTaskType.toOption()" placeholder="请选择任务类型" allow-clear />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item field="shop_id" label="产品" label-col-flex="60px">
              <a-select v-model="searchForm.shop_id" :options="shopOptions" placeholder="请选择产品" allow-clear />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row>
          <a-col :span="8">
            <a-form-item field="amount" label="货款(区间)" label-col-flex="100px">
              <a-input-number v-model="searchForm.amount[0]" placeholder="订单金额大于" />
              <a-input-number v-model="searchForm.amount[1]" placeholder="订单金额小于" />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="platform" label="平台" label-col-flex="60px">
              <a-select v-model="searchForm.platform" :options="dictStore.getPlatformDict.map((item) => ({ label: item.title, value: item.key }))" placeholder="请选择组" allow-clear />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="user_group" label="组" label-col-flex="60px">
              <a-select v-model="searchForm.user_group" :options="dictStore.getDict?.CRMUserGroup.toOption()" placeholder="请选择组" allow-clear />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <div class="flex justify-end">
              <a-button @click="handleReset">
                清空
                <template #icon>
                  <icon-delete />
                </template>
              </a-button>
              <a-button type="primary" @click="send()">
                <template #icon>
                  <icon-search />
                </template>
                查询
              </a-button>
              <a-button>
                <template #icon>
                  <icon-export />
                </template>
                导出
              </a-button>
            </div>
          </a-col>
        </a-row>
      </a-form>
      <a-table
        :loading="loading"
        :columns="columns"
        :data="data"
        :bordered="{ wrapper: true, cell: true }"
        :pagination="{ current: page, total }"
        @page-change="(value: number) => { page = value }"
      />
    </div>
  </div>
</template>

<style scoped>
</style>
