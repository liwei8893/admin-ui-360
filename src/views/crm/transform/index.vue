<script setup lang="tsx">
import type { BasicColumn } from '@cps/ma-crud/types'
import { useApi } from '@/api'

defineOptions({ name: 'crm:transform' })

const selectedKeys = ref(['1'])

const reportTypeOptions = ref([
  { label: '总个人统计', value: '1' },
  { label: '总小组统计', value: '2' },
  { label: '总区统计', value: '3' },
])
const columns = reactive<BasicColumn[]>([
  {
    title: '平台',
    dataIndex: 'id',

  },
  {
    title: '区',
    dataIndex: 'shop.shop_name',

  },
  {
    title: '组',
    dataIndex: 'order_number',

  },
  {
    title: '员工',
    dataIndex: 'amount',

  },
  {
    title: '任务类型',
    dataIndex: 'order_status',

  },
  {
    title: '任务数量',
    dataIndex: 'order_type',
  },
  {
    title: '已处理数量',
    dataIndex: 'order_type',
  },
  {
    title: '未处理数量',
    dataIndex: 'order_type',
  },
  {
    title: '下单数',
    dataIndex: 'order_type',
  },
  {
    title: '下单金额',
    dataIndex: 'order_type',
  },
  {
    title: '通过单',
    dataIndex: 'order_type',
  },
  {
    title: '通过金额',
    dataIndex: 'order_type',
  },

  {
    title: '下单率',
    dataIndex: 'address_id',

  },

])
const data = ref([])
const initForm = {
  course_name: '世界记忆冠军班46期（高）',
}
const { form: searchForm, reset: searchFormReset } = useForm(form => useApi.crm.crmStudyRecord.getList(form), {
  initialForm: initForm,
})
function handleReset() {
  searchFormReset()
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
        <a-row :gutter="12">
          <a-col :span="8">
            <a-form-item field="name" label="统计时间(截止)" label-col-flex="100px">
              <a-range-picker style="" format="YYYY-MM-DD" />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="name" tooltip="" label="订单状态" label-col-flex="60px">
              <a-input />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="name" tooltip="" label="任务类型" label-col-flex="60px">
              <a-input />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item field="name" tooltip="" label="产品" label-col-flex="60px">
              <a-input />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row>
          <a-col :span="8">
            <a-form-item field="name" label="货款(区间)" label-col-flex="100px">
              <a-input-number
                :style="{ width: '49%' }"
                placeholder="订单金额大于"
              />
              <a-input-number
                :style="{ width: '49%' }"
                placeholder="订单金额小于"
              />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="name" tooltip="" label="区" label-col-flex="60px">
              <a-input />
            </a-form-item>
          </a-col>
          <a-col :span="5">
            <a-form-item field="name" tooltip="" label="平台" label-col-flex="60px">
              <a-input />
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
              <a-button type="primary">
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
      <a-table :columns="columns" :data="data" />
    </div>
  </div>
</template>

<style scoped>
</style>
