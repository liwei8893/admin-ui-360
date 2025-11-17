<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import type { UserInfoType } from '@/types/users.ts'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'

defineOptions({ name: 'users:userDownloadFileLog' })

const props = defineProps<{ userInfo?: UserInfoType }>()
const { userDownloadFileLog } = useApi.users
const crudRef = ref<InstanceType<typeof MaCrud>>()
const crud = reactive<BasicCrud>({
  rowSelection: undefined,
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
    params.user_id = props.userInfo?.id
  },
  api: userDownloadFileLog.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  export: {
    show: true,
    url: 'users/userDownloadFileLog/export',
    auth: ['users:userDownloadFileLog:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入',
    },
  },
  {
    title: '用户ID',
    dataIndex: 'user_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入用户ID',
    },
  },
  {
    title: '章节ID',
    dataIndex: 'periods_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入章节ID',
    },
  },
  {
    title: '文件ID',
    dataIndex: 'file_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入文件ID',
    },
    type: 'file',
    multiple: false,
  },
  {
    title: '课程名称',
    dataIndex: 'course_name',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    rules: {
      required: true,
      message: '请输入课程名称',
    },
  },
  {
    title: '章节名称',
    dataIndex: 'periods_name',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    rules: {
      required: true,
      message: '请输入章节名称',
    },
  },
  {
    title: '文件名称',
    dataIndex: 'file_name',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    rules: {
      required: true,
      message: '请输入文件名称',
    },
    type: 'file',
    multiple: false,
  },
  {
    title: '下载时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    showTime: true,
  },
])
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
