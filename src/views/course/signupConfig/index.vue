<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { isMobile } from '@/utils'

const crudRef = ref()

const dictStore = useDictStore()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.signupConfig.getList,
  recycleApi: useApi.course.signupConfig.getRecycleList,
  isDbClickEdit: false,
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.withCourse = true
    params.withGrade = true
  },
  afterRequest: (data) => {
    data.forEach((item) => {
      item.app = String(item.app)
      item.real_year = Number(item.real_year)
    })
  },
  operationColumn: true,
  operationWidth: 200,
  add: {
    show: true,
    api: useApi.course.signupConfig.save,
    auth: ['course:signupConfig:save'],
  },
  edit: {
    show: true,
    api: useApi.course.signupConfig.update,
    auth: ['course:signupConfig:update'],
  },
  delete: {
    show: true,
    api: useApi.course.signupConfig.deletes,
    auth: ['course:signupConfig:delete'],
    realApi: useApi.course.signupConfig.realDeletes,
    realAuth: ['course:signupConfig:realDeletes'],
  },
  recovery: {
    show: true,
    api: useApi.course.signupConfig.recoverys,
    auth: ['course:signupConfig:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '课程名称',
    dataIndex: 'title',
    formType: 'input',
    width: 180,
    search: true,
    fixed: isMobile ? undefined : 'left',
    rules: { required: true, message: '课程名称必填' },
  },
  {
    title: '模板类型',
    dataIndex: 'type',
    formType: 'select',
    dict: { data: [{ label: '教务用', value: 1 }, { label: '课程顾问用', value: 2 }], translation: true },
    addDefaultValue: 1,
    search: true,
    width: 120,
    rules: { required: true, message: '模板类型必填' },
  },
  {
    title: '所属应用',
    dataIndex: 'app',
    width: 120,
    formType: 'radio',
    search: true,
    addDisplay: true,
    editDisplay: true,
    dict: { data: dictStore.getAppDict, translation: true, props: { label: 'title', value: 'key' } },
    customRender: ({ record }) => {
      const { app } = record
      const color = { 1: 'orangered', 2: 'arcoblue', 3: 'purple' }
      const label = dictStore.getAppDict.find(dict => dict.key === app)?.title
      return <A-Tag color={color[app]} bordered class="ml-1">{label}</A-Tag>
    },
    addDefaultValue: '1',
  },
  {
    title: '金额',
    dataIndex: 'price',
    formType: 'input-number',
    search: false,
    width: 100,
    rules: { required: true, message: '金额必填' },
  },
  {
    title: '天数',
    dataIndex: 'day',
    formType: 'input-number',
    search: false,
    width: 100,
    rules: { required: true, message: '天数必填' },
  },
  {
    title: '报名年数',
    dataIndex: 'real_year',
    formType: 'input-number',
    search: false,
    width: 120,
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    search: false,
    width: 130,
    addDefaultValue: 0,
  },
  {
    title: '关联课程',
    dataIndex: 'course_ids',
    formType: 'SelectCourse',
    width: 180,
    component: {
      props: {
        readonly: false,
      },
    },
    editDefaultValue: (record) => {
      return record?.course_signup?.map(item => item.id) ?? []
    },
    customRender: ({ record }) => {
      return record?.course_signup?.map(item => item.title)?.join() ?? ''
    },
  },
  {
    title: '关联年级',
    dataIndex: 'grade_ids',
    formType: 'select',
    width: 170,
    multiple: true,
    dict: { data: dictStore.getGradeDict, translation: true, props: { label: 'title', value: 'key' } },
    editDefaultValue: (record) => {
      return record?.grade_signup?.map(item => item.key) ?? []
    },
    customRender: ({ record }) => {
      return record?.grade_signup?.map(item => item.title).join() ?? ''
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'textarea',
  },
])
</script>

<script lang="tsx">
export default { name: 'course:signupConfig' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :columns="columns" :crud="crud" />
  </div>
</template>
