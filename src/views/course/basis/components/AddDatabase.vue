<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'
import EditDatabase from '@/views/course/basis/components/EditDatabase.vue'
import ImportDatabase from '@/views/course/basis/components/ImportDatabase.vue'

const emit = defineEmits(['success'])
const { coursePeriodsFile } = useApi.course
const crudRef = ref<InstanceType<typeof MaCrud>>()

const editRef = useTemplateRef('editRef')
const importRef = useTemplateRef('importRef')
const showModal = ref(false)
const periodId = ref()
const courseBasisId = ref<number>()
const title = ref('关联资料')

const crud = reactive<BasicCrud>({
  autoRequest: false,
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
    params.periods_id = periodId.value
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'asc']
  },
  api: coursePeriodsFile.getList,
  delete: {
    show: true,
    api: coursePeriodsFile.deletes,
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
    title: '章节ID',
    dataIndex: 'periods_id',
    formType: 'input',
    search: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '文件名称',
    dataIndex: 'file_name',
    formType: 'input',
    search: true,
  },
  {
    title: '原始文件名',
    dataIndex: 'file.origin_name',
    formType: 'input',
    search: false,
  },
  {
    title: '文件地址',
    dataIndex: 'file.url',
    formType: 'input',
    search: false,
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
])

function openModal(data: Recordable, basisId?: number) {
  periodId.value = data.id
  courseBasisId.value = data.course_basis_id ?? basisId
  title.value = data.title
  showModal.value = true
  crudRef.value?.requestData()
}

function handleAdd() {
  editRef.value?.open(periodId.value, undefined, courseBasisId.value)
}
function handleEdit(record: Recordable) {
  editRef.value?.open(periodId.value, record, courseBasisId.value)
}

function handleRefresh() {
  crudRef.value?.refresh()
  emit('success')
}

function handleImport() {
  importRef.value?.open(periodId.value, courseBasisId.value)
}

defineExpose({
  openModal,
})
</script>

<template>
  <a-modal v-model:visible="showModal" :title="title" fullscreen v-bind="$attrs">
    <div class="ma-content-block justify-between p-4 lg:flex">
      <!-- CRUD 组件 -->
      <MaCrud ref="crudRef" :crud="crud" :columns="columns">
        <template #tableBeforeButtons>
          <a-button type="primary" @click="handleAdd">
            新增
          </a-button>
          <a-button type="primary" @click="handleImport">
            导入
          </a-button>
        </template>
        <template #operationBeforeExtend="{ record }">
          <a-link type="primary" @click="handleEdit(record)">
            <icon-edit /> 编辑
          </a-link>
        </template>
      </MaCrud>
    </div>
    <EditDatabase ref="editRef" @refresh="handleRefresh" />
    <ImportDatabase ref="importRef" @success="handleRefresh" />
  </a-modal>
</template>

<style scoped>

</style>
