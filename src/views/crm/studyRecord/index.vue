<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'
import StaByCourse from '@/views/crm/studyRecord/StaByCourse.vue'
import Import from './Import.vue'

defineOptions({ name: 'crm:studyRecord' })

const { crmStudyRecord } = useApi.crm
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '100px',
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
    params.orderBy = ['enter_class_time']
    params.orderType = ['desc']
  },
  api: crmStudyRecord.getList,
  afterRequest: (data) => { data.forEach(() => {}) },
  add: {
    show: false,
    api: crmStudyRecord.save,
    auth: ['crm:studyRecord:save'],
  },
  edit: {
    show: false,
    api: crmStudyRecord.update,
    auth: ['crm:studyRecord:update'],
  },
  delete: {
    show: false,
    api: crmStudyRecord.deletes,
    auth: ['crm:studyRecord:delete'],
  },
  import: {
    show: false,
    url: 'crm/studyRecord/import',
    templateUrl: 'crm/studyRecord/downloadTemplate',
    auth: ['crm:studyRecord:import'],
  },
  export: {
    show: true,
    url: 'crm/studyRecord/export',
    auth: ['crm:studyRecord:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '自增主键',
    dataIndex: 'id',
    formType: 'input',
    search: false,
    hide: true,
    display: false,
  },
  {
    title: '用户ID',
    dataIndex: 'user_id',
    formType: 'input',
    search: false,
    hide: true,
    display: false,
  },
  {
    title: '姓名',
    dataIndex: 'name',
    formType: 'input',
    search: true,
    width: 120,
  },
  {
    title: '电话',
    dataIndex: 'phone',
    formType: 'input',
    search: true,
    width: 130,
  },
  {
    title: '辅导老师',
    dataIndex: 'tutor_teacher',
    formType: 'input',
    search: true,
    width: 140,
  },
  {
    title: '销售老师',
    dataIndex: 'sales_teacher',
    formType: 'input',
    search: true,
    width: 120,
  },
  {
    title: '主讲老师',
    dataIndex: 'main_teacher',
    formType: 'input',
    search: true,
    width: 120,
  },
  {
    title: '年级',
    dataIndex: 'grade',
    formType: 'input',
    search: true,
    width: 130,
  },
  {
    title: '课程名称',
    dataIndex: 'course_name',
    formType: 'input',
    search: true,
    width: 160,
  },
  {
    title: '课次名称',
    dataIndex: 'lesson_name',
    formType: 'input',
    search: true,
    width: 160,
  },
  {
    title: '进教室时间',
    dataIndex: 'enter_class_time',
    formType: 'date',
    search: false,
    width: 180,
  },
  {
    title: '离开教室时间',
    dataIndex: 'leave_class_time',
    formType: 'date',
    search: false,
    width: 180,
  },
  {
    title: '直播时长',
    dataIndex: 'live_duration',
    formType: 'input',
    search: false,
  },
  {
    title: '回放时长',
    dataIndex: 'playback_duration',
    formType: 'input',
    search: false,
  },
  {
    title: '互动次数',
    dataIndex: 'interaction_count',
    formType: 'input',
    search: false,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'input',
    search: false,
    width: 120,
  },
])

const importRef = useTemplateRef('importRef')
function handleOpenImport() {
  importRef.value?.open()
}

const selectedKeys = ref(['0'])
</script>

<template>
  <div class="ma-content-block h-full flex justify-between p-4">
    <div class="h-full w-2/12 p-2 shadow divide-y">
      <div class="flex-center pb-2 text-lg font-500">
        统计维度
      </div>
      <a-menu v-model:selected-keys="selectedKeys" mode="vertical">
        <a-menu-item key="0">
          <span>学员列表</span>
        </a-menu-item>
        <a-menu-item key="1">
          指定课程统计
        </a-menu-item>
      </a-menu>
    </div>
    <div class="ml-4 w-10/12">
      <MaCrud v-if="selectedKeys.includes('0')" ref="crudRef" :crud="crud" :columns="columns">
        <template #tableAfterButtons>
          <a-button v-auth="['crm:studyRecord:import']" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="handleOpenImport">
            <icon-upload />
            导入
          </a-button>
        </template>
      </MaCrud>
      <StaByCourse v-if="selectedKeys.includes('1')" />
    </div>
    <Import ref="importRef" />
  </div>
</template>
