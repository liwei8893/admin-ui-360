<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'
import { useApi } from '@/api'
import GenerateCardNumber from '@/views/commerce/card/components/GenerateCardNumber.vue'

const { commerceCard } = useApi.commerce
const crudRef = ref<InstanceType<typeof MaCrud>>()
const [registerGenerateModal, { openModal: openGenerateModal }] = useModal()
const dictStore = useDictStore()
function handleOpenGenerate() {
  openGenerateModal()
}
function handleGenerateSuccess() {
  crudRef.value?.refresh()
}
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
    params.withCourse = true
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: commerceCard.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  recycleApi: commerceCard.getRecycleList,
  add: {
    show: false,
    api: commerceCard.save,
    auth: ['commerce:card:save'],
  },
  edit: {
    show: false,
    api: commerceCard.update,
    auth: ['commerce:card:update'],
  },
  delete: {
    show: false,
    api: commerceCard.deletes,
    auth: ['commerce:card:delete'],
    realApi: commerceCard.realDeletes,
    realAuth: ['commerce:card:realDeletes'],
  },
  recovery: {
    show: true,
    api: commerceCard.recoverys,
    auth: ['commerce:card:recovery'],
  },
  import: {
    show: false,
    url: 'commerce/card/import',
    templateUrl: 'commerce/card/downloadTemplate',
    auth: ['commerce:card:import'],
  },
  export: {
    show: true,
    url: 'commerce/card/export',
    auth: ['commerce:card:export'],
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
    title: '卡号',
    dataIndex: 'card_id',
    formType: 'input-number',
    search: true,
    editDisplay: false,
    rules: {
      required: true,
      message: '请输入卡号',
    },
    width: 180,
  },
  {
    title: '课程名称',
    dataIndex: 'course_id',
    formType: 'select',
    search: true,
    dict: { url: '/course/basis/list?course_title=64', translation: true, props: { label: 'title', value: 'id' } },
    rules: {
      required: true,
      message: '请输入课程ID',
    },
    width: 200,
  },
  {
    title: '平台编号',
    dataIndex: 'platform',
    formType: 'select',
    width: 160,
    search: false,
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
  },
  {
    title: '有效期(天)',
    dataIndex: 'days',
    formType: 'input-number',
    width: 160,
    search: false,
  },
  {
    title: '是否使用',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    rules: {
      required: true,
      message: '请输入是否使用',
    },
    dict: {
      data: [
        {
          label: '已使用',
          value: '1',
        },
        {
          label: '未使用',
          value: '0',
        },
      ],
      translation: true,
    },
    width: 120,
    customRender: ({ record }) => {
      const color = ['red', 'arcoblue']
      const label = ['未使用', '已使用']
      return (
        <A-Tag color={color[record.status]} bordered>
          {label[record.status]}
        </A-Tag>
      )
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    search: true,
    addDisplay: false,
    editDisplay: false,
    showTime: true,
    width: 220,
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

<script lang="tsx">
export default { name: 'commerce:card' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #tableBeforeButtons>
        <a-button
          v-auth="['commerce:card:save']"
          type="primary"
          class="mt-2 w-full lg:mt-0 lg:w-auto"
          @click="handleOpenGenerate"
        >
          <icon-plus />
          生成卡号
        </a-button>
      </template>
    </MaCrud>
    <GenerateCardNumber @register="registerGenerateModal" @success="handleGenerateSuccess" />
  </div>
</template>
