<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import MaCrud from '@cps/ma-crud/index.vue'

defineOptions({ name: 'ai:knowsClassify' })

const { aiKnowsClassify } = useApi.ai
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
  api: aiKnowsClassify.getList,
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
  add: {
    show: true,
    api: aiKnowsClassify.save,
    auth: ['ai:knowsClassify:save'],
  },
  edit: {
    show: true,
    api: aiKnowsClassify.update,
    auth: ['ai:knowsClassify:update'],
  },
  delete: {
    show: true,
    api: aiKnowsClassify.deletes,
    auth: ['ai:knowsClassify:delete'],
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
    title: '父ID',
    dataIndex: 'parent_id',
    formType: 'tree-select',
    dict: { url: 'ai/knowsClassify/tree' },
    editDefaultValue: (record) => {
      return record.parent_id === 0 ? undefined : record.parent_id
    },
  },
  {
    title: '组级集合',
    dataIndex: 'level',
    formType: 'input',
    search: false,
    hide: true,
    addDisplay: false,
    editDisplay: false,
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
    dict: {
      name: 'grade',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '科目',
    dataIndex: 'subject',
    formType: 'select',
    search: true,
    dict: {
      name: 'subject',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '考试占比',
    dataIndex: 'ratio',
    formType: 'input-number',
    search: false,
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'radio',
    search: true,
    dict: {
      name: 'data_status',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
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
