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

const { question } = useApi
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
  beforeRequest: (params) => {
    params.orderBy = ['new_state', 'sort', 'name']
    params.orderType = ['desc', 'desc', 'desc']
  },
  api: question.volume.getList,
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.type = String(item.type)
      item.answer = String(item.answer)
      item.subject = String(item.subject)
      item.grade = String(item.grade)
      item.difficulty = String(item.difficulty)
      item.new_state = String(item.new_state)
      item.month = String(item.month)
    })
  },
  recycleApi: question.volume.getRecycleList,
  add: {
    show: true,
    api: question.volume.save,
    auth: ['question:denseVolume:save'],
  },
  edit: {
    show: true,
    api: question.volume.update,
    auth: ['question:denseVolume:update'],
  },
  delete: {
    show: true,
    api: question.volume.deletes,
    auth: ['question:denseVolume:delete'],
    realApi: question.volume.realDeletes,
    realAuth: ['question:denseVolume:realDeletes'],
  },
  recovery: {
    show: true,
    api: question.volume.recoverys,
    auth: ['question:denseVolume:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '名称',
    dataIndex: 'name',
    formType: 'input',
    search: true,
    width: 240,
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
    title: '试卷分类',
    dataIndex: 'type',
    formType: 'select',
    search: true,
    multiple: false,
    searchDefaultValue: '1',
    dict: {
      data: [
        {
          label: '月考优题',
          value: '1',
        },
        {
          label: '期中优题',
          value: '2',
        },
        {
          label: '期末优题',
          value: '3',
        },
        {
          label: '中考优题',
          value: '4',
        },
        {
          label: '高一优题',
          value: '5',
        },
        {
          label: '高二优题',
          value: '6',
        },
        {
          label: '高三优题',
          value: '7',
        },
      ],
      props: {
        label: 'label',
        value: 'value',
      },
      translation: true,
    },
  },
  {
    title: '试卷类型',
    dataIndex: 'answer',
    formType: 'select',
    search: true,
    multiple: false,
    dict: {
      data: [
        {
          label: '试卷',
          value: '0',
        },
        {
          label: '答案',
          value: '1',
        },
      ],
      props: {
        label: 'label',
        value: 'value',
      },
      translation: true,
    },
  },
  {
    title: '2:超级会员能看',
    dataIndex: 'is_vip',
    formType: 'select',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '月份',
    dataIndex: 'month',
    formType: 'select',
    search: true,
    dict: {
      name: 'month',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '解析URL',
    dataIndex: 'url',
    formType: 'SelectResource',
    component: { props: { title: '选择资源', mimeType: 'application' } },
    search: false,
  },
  {
    title: '是否最新',
    dataIndex: 'new_state',
    formType: 'select',
    search: true,
    multiple: false,
    dict: {
      data: [
        {
          label: '是',
          value: '1',
        },
        {
          label: '否',
          value: '0',
        },
      ],
      props: {
        label: 'label',
        value: 'value',
      },
      translation: true,
    },
  },
  {
    title: '难度',
    dataIndex: 'difficulty',
    formType: 'select',
    search: true,
    multiple: false,
    dict: {
      data: [
        {
          label: '3星',
          value: '3',
        },
        {
          label: '5星',
          value: '5',
        },
      ],
      props: {
        label: 'label',
        value: 'value',
      },
      translation: true,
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
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '删除时间',
    dataIndex: 'deleted_at',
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
])
</script>

<script lang="tsx">
export default { name: 'question:denseVolume' }
</script>
