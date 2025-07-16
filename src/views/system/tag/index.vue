<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store'

const { system: { tag } } = useApi
const crudRef = ref<InstanceType<typeof MaCrud>>()

function switchStatus(statusValue, id, statusName) {
  tag.changeStatus({ id, statusName, statusValue }).then((res) => {
    res.success && Message.success(res.message)
  })
}

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 120,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  beforeRequest: (params) => {
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: tag.getList,
  recycleApi: tag.getRecycleList,
  add: {
    show: true,
    api: tag.save,
    auth: ['system:tag:save'],
  },
  edit: {
    show: true,
    api: tag.update,
    auth: ['system:tag:update'],
  },
  delete: {
    show: true,
    api: tag.deletes,
    auth: ['system:tag:delete'],
    realApi: tag.realDeletes,
    realAuth: ['system:tag:realDeletes'],
  },
  recovery: {
    show: true,
    api: tag.recoverys,
    auth: ['system:tag:recovery'],
  },
  import: {
    show: true,
    url: 'tags/tag/import',
    templateUrl: 'system/tag/downloadTemplate',
    auth: ['system:tag:import'],
  },
  export: {
    show: true,
    url: 'system/tag/export',
    auth: ['system:tag:export'],
  },
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: 'Id',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    width: 120,
  },
  {
    title: '标签名称',
    dataIndex: 'name',
    formType: 'input',
    search: true,
    width: 190,
  },
  {
    title: '标签状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    addDefaultValue: '1',
    dict: {
      data: dictStore.getDict?.data_status,
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
    width: 190,
  },
  {
    title: '创建者',
    dataIndex: 'created_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '更新者',
    dataIndex: 'updated_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    width: 190,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    width: 190,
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
</script>

<script lang="tsx">
export default { name: 'system:tag' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
