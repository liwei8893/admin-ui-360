<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'

defineOptions({ name: 'question:examClassify' })

const { examClassify } = useApi.question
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
  },
  beforeRequest: () => {},
  api: examClassify.getList,
  afterRequest: (data) => {
    const transitionStatus = (dataRes: any[]) => {
      dataRes.forEach((item) => {
        item.status = String(item.status)
        item.grade = String(item.grade)
        item.subject = String(item.subject)
        if (item.children && item.children.length > 0)
          transitionStatus(item.children)
      })
    }
    transitionStatus(data)
  },
  recycleApi: examClassify.getRecycleList,
  add: {
    show: true,
    api: examClassify.save,
    auth: ['question:examClassify:save'],
  },
  edit: {
    show: true,
    api: examClassify.update,
    auth: ['question:examClassify:update'],
  },
  delete: {
    show: true,
    api: examClassify.deletes,
    auth: ['question:examClassify:delete'],
    realApi: examClassify.realDeletes,
    realAuth: ['question:examClassify:realDeletes'],
  },
  recovery: {
    show: true,
    api: examClassify.recoverys,
    auth: ['question:examClassify:recovery'],
  },
  import: {
    show: false,
    url: 'question/examClassify/import',
    templateUrl: 'question/examClassify/downloadTemplate',
    auth: ['question:examClassify:import'],
  },
  export: {
    show: false,
    url: 'question/examClassify/export',
    auth: ['question:examClassify:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '主键',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    rules: {
      required: true,
      message: '请输入主键',
    },
  },
  {
    title: '父ID',
    dataIndex: 'parent_id',
    formType: 'tree-select',
    dict: { url: 'question/examClassify/tree' },
    editDefaultValue: (record) => {
      return record.parent_id === 0 ? undefined : record.parent_id
    },
  },
  {
    title: '组级集合',
    dataIndex: 'level',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    rules: {
      required: false,
      message: '请输入组级集合',
    },
  },
  {
    title: '菜单名称',
    dataIndex: 'name',
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入菜单名称',
    },
  },
  {
    title: '年级',
    dataIndex: 'grade',
    formType: 'select',
    search: true,
    dict: { name: 'grade', props: { label: 'title', value: 'key' }, translation: true },
    rules: {
      required: true,
      message: '请选择年级',
    },
  },
  {
    title: '科目',
    dataIndex: 'subject',
    formType: 'select',
    search: true,
    dict: { name: 'subject', props: { label: 'title', value: 'key' }, translation: true },
    rules: {
      required: true,
      message: '请选择科目',
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    dict: { name: 'data_status', props: { label: 'title', value: 'key' }, translation: true },
    addDefaultValue: '1',
    customRender: ({ record }) => {
      const color = record.status === '1' ? 'arcoblue' : 'red'
      const label = record.status === '1' ? '正常' : '停用'
      return (
        <A-Tag color={color} bordered>
          {label}
        </A-Tag>
      )
    },
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    search: false,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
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

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
