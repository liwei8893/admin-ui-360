<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import EditModal from '@/views/play/idiom/EditModal.vue'
import MaCrud from '@cps/ma-crud/index.vue'

const { playIdiom } = useApi.play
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
  beforeRequest: (params) => {},
  api: playIdiom.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  recycleApi: playIdiom.getRecycleList,
  add: {
    show: false,
    api: playIdiom.save,
    auth: ['play:idiom:save'],
  },
  edit: {
    show: false,
    api: playIdiom.update,
    auth: ['play:idiom:update'],
  },
  delete: {
    show: false,
    api: playIdiom.deletes,
    auth: ['play:idiom:delete'],
    realApi: playIdiom.realDeletes,
    realAuth: ['play:idiom:realDeletes'],
  },
  recovery: {
    show: false,
    api: playIdiom.recoverys,
    auth: ['play:idiom:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '关卡',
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
    title: '棋盘',
    dataIndex: 'board',
    formType: 'input',
    customRender: ({ record }) => {
      return record.board.filter(item => item !== '').join(',')
    },
  },
  {
    title: '提示词',
    dataIndex: 'words',
    formType: 'input',
    customRender: ({ record }) => {
      return record.words.map(item => item.word).join(',')
    },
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

function refresh() {
  crudRef.value?.refresh()
}

const editRef = ref<InstanceType<typeof EditModal>>()

function editAction(record?: any, isEdit?: boolean) {
  editRef.value?.open(record, isEdit)
}
</script>

<script lang="tsx">
export default { name: 'play:idiom' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #tableBeforeButtons>
        <a-button v-auth="['play:idiom:save']" type="primary" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="editAction({}, false)">
          <icon-plus />
          新增
        </a-button>
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-link
          v-auth="['play:idiom:update']"
          type="primary"
          @click="editAction(record, true)"
        >
          <icon-edit /> 编辑
        </a-link>
      </template>
    </MaCrud>
    <EditModal ref="editRef" @ok="refresh()" />
  </div>
</template>
