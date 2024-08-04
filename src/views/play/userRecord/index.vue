<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useClipboard } from '@vueuse/core'
import { useApi } from '@/api'
import { isMobile } from '@/utils'

const { playUserRecord } = useApi.play
const crudRef = ref<InstanceType<typeof MaCrud>>()
const { copy } = useClipboard({ legacy: true })

const crud = reactive<BasicCrud>({
  searchLabelWidth: '130px',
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
    params.withUser = true
  },
  api: playUserRecord.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  export: {
    show: true,
    url: 'play/userRecord/export',
    auth: ['play:userRecord:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '主键',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入主键',
    },
  },
  {
    title: '用户ID',
    dataIndex: 'user_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入用户ID',
    },
  },
  {
    title: '用户姓名',
    dataIndex: 'user_name',
    formType: 'input',
    width: 150,
    addDisplay: false,
    editDisplay: false,
    ...!isMobile && { fixed: 'left' },
    customRender: ({ record }) => {
      return record.user?.user_name
    },
  },
  {
    title: '手机号',
    dataIndex: 'mobile',
    formType: 'input',
    search: true,
    width: 130,
    addDisplay: false,
    editDisplay: false,
    customRender: ({ record }) => {
      return <span class="select-all" onClick={() => copy(record.user?.mobile)}>{record.user?.mobile}</span>
    },
  },
  {
    title: '平台编号',
    dataIndex: 'old_platform',
    width: 100,
    addDisplay: false,
    editDisplay: false,
    customRender: ({ record }) => {
      return record.user?.old_platform
    },
  },
  {
    title: '成语接龙关卡等级',
    dataIndex: 'idiom_id',
    formType: 'input-number',
    search: true,
    rules: {
      required: true,
      message: '请输入成语接龙关卡等级',
    },
  },
  {
    title: '数独最高分数',
    dataIndex: 'sudoku_score',
    formType: 'input-number',
    search: true,
    rules: {
      required: true,
      message: '请输入数独最高分数',
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    width: 160,
    hide: false,
    showTime: true,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    width: 160,
    hide: false,
    showTime: true,
  },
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
</script>

<script lang="tsx">
export default { name: 'play:userRecord' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
