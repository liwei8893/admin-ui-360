<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import EditModal from '@/views/play/word/EditModal.vue'
import MaCrud from '@cps/ma-crud/index.vue'

const { playWord } = useApi.play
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
  api: playWord.getList,
  afterRequest: (data) => { data.forEach((item) => {}) },
  add: {
    show: false,
    api: playWord.save,
    auth: ['play:word:save'],
  },
  edit: {
    show: false,
    api: playWord.update,
    auth: ['play:word:update'],
  },
  export: {
    show: true,
    url: 'play/word/export',
    auth: ['play:word:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '关卡',
    dataIndex: 'id',
    formType: 'input-number',
    search: true,
  },
  {
    title: '单词',
    dataIndex: 'word',
    formType: 'input',
    search: true,
  },
  {
    title: '英式英标',
    dataIndex: 'uk',
    formType: 'input',
    search: false,
  },
  {
    title: '英式发音',
    dataIndex: 'uk_speech',
    formType: 'input',
    search: false,
  },
  {
    title: '美式英标',
    dataIndex: 'us',
    formType: 'input',
    search: false,
  },
  {
    title: '美式发音',
    dataIndex: 'us_speech',
    formType: 'input',
    search: false,
  },
  {
    title: '中文翻译',
    dataIndex: 'trs',
    formType: 'input',
    hide: true,
  },
  {
    title: '卡片单词',
    dataIndex: 'word_card',
    formType: 'input',
    hide: true,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    showTime: true,
    width: 180,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    showTime: true,
    width: 180,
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

function editAction(record: any, isEdit: boolean) {
  editRef.value?.open(record, isEdit)
}
</script>

<script lang="tsx">
export default { name: 'play:word' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #tableBeforeButtons>
        <a-button v-auth="['play:word:save']" type="primary" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="editAction({}, false)">
          <icon-plus />
          新增
        </a-button>
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-link
          v-auth="['play:word:update']"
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
