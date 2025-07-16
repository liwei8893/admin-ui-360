<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'

const props = defineProps<{
  lotteryId: number
}>()

const { lotteryUser } = useApi.operation
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: false,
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
    params.lottery_id = props.lotteryId
    params.withUser = true
    params.withLotteryPrize = true
  },
  api: lotteryUser.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '用户ID',
    dataIndex: 'user_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '奖品ID',
    dataIndex: 'lottery_prize_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '抽奖ID',
    dataIndex: 'lottery_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '用户名称',
    dataIndex: 'user_name',
    formType: 'input',
    search: false,
    customRender: ({ record }) => {
      return record.user?.user_name ?? ''
    },
  },
  {
    title: '手机号',
    dataIndex: 'mobile',
    formType: 'input',
    search: true,
    customRender: ({ record }) => {
      return record.user?.mobile ?? ''
    },
  },
  {
    title: '奖品名称',
    dataIndex: 'lottery_prize_name',
    formType: 'input',
    search: false,
    customRender: ({ record }) => {
      return record.lottery_prize?.name ?? '未中奖'
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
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
export default { name: 'operation:lotteryUser' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
