<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import ConfigModal from '@/views/pay/link/configModal.vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'

const { payLink } = useApi.pay
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  pageLayout: 'fixed',
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '90px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 180,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  beforeRequest: (params) => {
    params.withCourse = true
  },
  api: payLink.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  recycleApi: payLink.getRecycleList,
  beforeAdd: () => {
  },
  add: {
    show: true,
    api: payLink.save,
    auth: ['pay:link:save'],
  },
  beforeEdit: () => {
  },
  edit: {
    show: true,
    api: payLink.update,
    auth: ['pay:link:update'],
  },
  delete: {
    show: true,
    api: payLink.deletes,
    auth: ['pay:link:delete'],
    realApi: payLink.realDeletes,
    realAuth: ['pay:link:realDeletes'],
  },
  recovery: {
    show: true,
    api: payLink.recoverys,
    auth: ['pay:link:recovery'],
  },
})

const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
    width: 100,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'input',
    search: true,
    rules: {
      required: true,
      message: '请输入备注',
    },
    width: 180,
  },
  {
    title: '关联平台',
    dataIndex: 'platform',
    formType: 'select',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    rules: {
      required: true,
      message: '请输入平台编号',
    },
    width: 120,
  },
  {
    title: '关联商户',
    dataIndex: 'config_id',
    formType: 'select',
    dict: { url: 'pay/config/getSelect', translation: true, props: { label: 'remark', value: 'id' } },
    search: true,
    rules: {
      required: true,
      message: '请输入商户ID',
    },
  },
  {
    title: '关联公众号',
    dataIndex: 'auth_id',
    formType: 'select',
    dict: { url: 'pay/auth/getSelect', translation: true, props: { label: 'remark', value: 'id' } },
    search: true,
    rules: {
      required: true,
      message: '请输入公众号ID',
    },
    width: 130,
  },
  {
    title: '关联课程',
    dataIndex: 'course_id',
    formType: 'SelectCourseOne',
    width: 180,
    editDefaultValue: (record) => {
      return record.course?.id ?? 0
    },
    customRender: ({ record }) => {
      return record?.course?.title ?? ''
    },
    rules: [{ required: true, message: '请关联课程' }],
  },
  {
    title: '付款金额',
    dataIndex: 'price',
    formType: 'input-number',
    width: 120,
    rules: [{ required: true, message: '请输入付款金额' }],
  },
  {
    title: '有效期(天)',
    dataIndex: 'indate',
    formType: 'input-number',
    width: 120,
    rules: [{ required: true, message: '请输入有效期' }],
  },
  {
    title: '关联图片',
    dataIndex: 'image',
    formType: 'SelectResource',
    component: { props: { mimeType: 'image' } },
    search: false,
    rules: {
      required: true,
      message: '请选择关联图片',
    },
    width: 120,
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
])

const [registerModal, { openModal }] = useModal()
function openConfigModal(data) {
  openModal(true, data)
}
</script>

<script lang="tsx">
export default { name: 'pay:link' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link @click="openConfigModal(record)">
          配置
        </a-link>
      </template>
    </MaCrud>
    <ConfigModal @register="registerModal" />
  </div>
</template>
