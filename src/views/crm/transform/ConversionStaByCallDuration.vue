<script setup lang="tsx">
import type { TableColumnData } from '@arco-design/web-vue'
import { useApi } from '@/api'

const dictStore = useDictStore()

const columns: TableColumnData[] = reactive([
  { title: '组', dataIndex: 'user_group', render: ({ record }) => dictStore.getDict?.CRMUserGroup.getTitle(record.user_group) },
  { title: '员工', dataIndex: 'nickname' },
  { title: '任务数量', dataIndex: 'user_count' },
  { title: '通话时长', dataIndex: 'call_duration', render: ({ record }) => `${record.call_duration / 60}分钟` },
  { title: '下单数', dataIndex: 'order_count' },
  { title: '下单金额', dataIndex: 'order_amount' },
  { title: '通过单', dataIndex: 'pass_count' },
  { title: '通过金额', dataIndex: 'pass_amount' },
  { title: '下单率', dataIndex: 'pass_rate', render: ({ record }) => `${(record.pass_rate * 100)}%` },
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
const { form: searchForm, reset: searchFormReset } = useForm(form => useApi.crm.sta.getConversionStaByCallDuration(form), {
  initialForm: initForm,
})
const { data, page, total, send, loading } = usePagination(
  (page, pageSize) => useApi.crm.sta.getConversionStaByCallDuration({ ...searchForm.value, page, pageSize }),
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
  <div>
    <a-form :model="searchForm">
      <a-row>
        <a-col :span="8">
          <a-form-item field="created_at" label="统计时间(截止)" label-col-flex="100px">
            <a-range-picker v-model="searchForm.created_at" format="YYYY-MM-DD" />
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
</template>

<style scoped>
</style>
