<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'

const props = defineProps<{
  lotteryId: number
}>()

const { lotteryPrize } = useApi.operation
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
    labelWidth: '140px',
  },
  beforeRequest: (params) => {
    params.lottery_id = props.lotteryId
  },
  api: lotteryPrize.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  recycleApi: lotteryPrize.getRecycleList,
  beforeAdd: (form) => {
    form.lottery_id = props.lotteryId
  },
  add: {
    show: true,
    api: lotteryPrize.save,
    auth: ['operation:lotteryPrize:save'],
  },
  edit: {
    show: true,
    api: lotteryPrize.update,
    auth: ['operation:lotteryPrize:update'],
  },
  delete: {
    show: true,
    api: lotteryPrize.deletes,
    auth: ['operation:lotteryPrize:delete'],
    realApi: lotteryPrize.realDeletes,
    realAuth: ['operation:lotteryPrize:realDeletes'],
  },
  recovery: {
    show: true,
    api: lotteryPrize.recoverys,
    auth: ['operation:lotteryPrize:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '奖品名称',
    dataIndex: 'name',
    formType: 'input',
    rules: {
      required: true,
      message: '请输入抽奖奖品名称',
    },
  },
  {
    title: '1:实物奖品 2:虚拟奖品 3:积分奖品 4:优惠券奖品 5:红包奖品',
    dataIndex: 'type',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '关联抽奖ID',
    dataIndex: 'lottery_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '奖品数量',
    dataIndex: 'num',
    formType: 'input-number',
    rules: {
      required: true,
      message: '请输入奖品数量',
    },
  },
  {
    title: '剩余数量',
    dataIndex: 'last_num',
    formType: 'input-number',
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '获奖概率(%)',
    dataIndex: 'rate',
    formType: 'input-number',
    rules: {
      required: true,
      message: '请输入抽奖概率',
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'input',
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
export default { name: 'operation:lotteryPrize' }
</script>
