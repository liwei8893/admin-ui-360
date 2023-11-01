<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link @click="openLotteryPrize(record)">
          奖品
        </a-link>
        <a-link @click="openLotteryUser(record)">
          名单
        </a-link>
      </template>
    </MaCrud>
    <a-modal v-model:visible="showLotteryPrize" title="抽奖奖品" fullscreen>
      <LotteryPrize v-if="showLotteryPrize" :lottery-id="curRowId" />
    </a-modal>
    <a-modal v-model:visible="showLotteryUser" title="抽奖奖品" fullscreen>
      <LotteryUser v-if="showLotteryUser" :lottery-id="curRowId" />
    </a-modal>
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import LotteryPrize from './Prize.vue'
import LotteryUser from './User.vue'
import { dateUtil } from '@/utils'
import { useApi } from '@/api'

const curRowId = ref()
// 奖品
const showLotteryPrize = ref(false)
function openLotteryPrize(record: any) {
  curRowId.value = record.id
  showLotteryPrize.value = true
}
// 名单
const showLotteryUser = ref(false)
function openLotteryUser(record: any) {
  curRowId.value = record.id
  showLotteryUser.value = true
}

const { lottery } = useApi.operation
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '110px',
  searchCustomerLayout: true,
  pk: 'id',
  operationColumn: true,
  operationWidth: 220,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
    labelWidth: '120px',
  },
  beforeRequest: (params) => {
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: lottery.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  recycleApi: lottery.getRecycleList,
  add: {
    show: true,
    api: lottery.save,
    auth: ['operation:lottery:save'],
  },
  edit: {
    show: true,
    api: lottery.update,
    auth: ['operation:lottery:update'],
  },
  delete: {
    show: true,
    api: lottery.deletes,
    auth: ['operation:lottery:delete'],
    realApi: lottery.realDeletes,
    realAuth: ['operation:lottery:realDeletes'],
  },
  recovery: {
    show: true,
    api: lottery.recoverys,
    auth: ['operation:lottery:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 100,
  },
  {
    title: '抽奖名称',
    dataIndex: 'name',
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入抽奖活动名称',
    },
    width: 190,
  },
  {
    title: '抽奖开始时间',
    dataIndex: 'start_time',
    formType: 'date',
    search: true,
    showTime: true,
    rules: {
      required: true,
      message: '请输入抽奖活动开始时间',
    },
    width: 190,
    searchSpan: 9,
    customRender: ({ record }) => {
      const startTime = dateUtil(record.start_time)
      const endTime = dateUtil(record.end_time)
      const isBetween = dateUtil().isBetween(startTime, endTime)
      return <span class={isBetween ? 'text-green-500' : 'text-red-500'}>{record.start_time}</span>
    },
  },
  {
    title: '抽奖结束时间',
    dataIndex: 'end_time',
    formType: 'date',
    search: false,
    showTime: true,
    rules: {
      required: true,
      message: '请输入抽奖活动结束时间',
    },
    customRender: ({ record }) => {
      const startTime = dateUtil(record.start_time)
      const endTime = dateUtil(record.end_time)
      const isBetween = dateUtil().isBetween(startTime, endTime)
      return <span class={isBetween ? 'text-green-500' : 'text-red-500'}>{record.end_time}</span>
    },
    width: 190,
    searchSpan: 9,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'input',
    width: 190,
  },
  {
    title: '',
    dataIndex: 'created_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'updated_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'created_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'deleted_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
])
</script>

<script lang="tsx">
export default { name: 'operation:lottery' }
</script>
