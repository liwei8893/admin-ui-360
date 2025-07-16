<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToDateTime } from '@/utils'
import { auth } from '@/utils/common'
import AiQuestionEdit from '@/views/ai/question/Edit.vue'

defineOptions({ name: 'ai:question' })

const { aiQuestion } = useApi.ai
const dictStore = useDictStore()

const crudRef = ref<InstanceType<typeof MaCrud>>()
const editRef = ref <InstanceType<typeof AiQuestionEdit>>()

function openAdd() {
  editRef.value?.openModal()
}
function editAction(record: Recordable) {
  editRef.value?.openModal(record)
}
function onModalSuccess() {
  crudRef.value?.refresh()
}
const isUpdateAuth = auth('ai:question:update')
const isSaveAuth = auth('ai:question:save')
async function onUpdateSort(record: Recordable) {
  const res = await aiQuestion.changeSort({ id: record.id, sort: record.sort })
  res.success && Message.success(res.message)
  await crudRef.value?.refresh()
}
const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 200,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.withAiKnowsClassify = true
  },
  api: aiQuestion.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.grade_id = String(item.grade_id)
      item.subject_id = String(item.subject_id)
      item.ques_type = String(item.ques_type)
      item.status = String(item.status)
      item.created_at = formatToDateTime(item.created_at)
      item.updated_at = formatToDateTime(item.updated_at)
    })
  },
  recycleApi: aiQuestion.getRecycleList,
  add: {
    show: false,
    api: aiQuestion.save,
    auth: ['ai:question:save'],
  },
  edit: {
    show: false,
    api: aiQuestion.update,
    auth: ['ai:question:update'],
  },
  delete: {
    show: true,
    api: aiQuestion.deletes,
    auth: ['ai:question:delete'],
    realApi: aiQuestion.realDeletes,
    realAuth: ['ai:question:realDeletes'],
  },
  recovery: {
    show: true,
    api: aiQuestion.recoverys,
    auth: ['ai:question:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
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
    title: '试题题目',
    dataIndex: 'ques_title',
    formType: 'input',
    search: true,
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    search: false,
    editDisplay: false,
    width: 125,
    customRender: ({ record }) => {
      return (
        <A-Input-Number
          mode="button"
          size="mini"
          disabled={!isUpdateAuth}
          v-model={record.sort}
          onBlur={() => {
            onUpdateSort(record)
          }}
        />
      )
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
    title: '文本题干',
    dataIndex: 'ques_stem_text',
    formType: 'editor',
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '试题类型',
    dataIndex: 'ques_type',
    formType: 'select',
    search: true,
    dict: {
      data: dictStore.getDict?.questionType,
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '分类',
    dataIndex: 'classify_id',
    formType: 'tree-select',
    search: true,
    addDisplay: false,
    editDisplay: false,
    hide: false,
    rules: {
      required: true,
      message: '请输入分类ID',
    },
    dict: { url: 'ai/knowsClassify/tree', translation: true },
    width: 120,
    customRender: ({ record }) => {
      return record.knows_classify?.name ?? ''
    },
  },
  {
    title: '年级',
    dataIndex: 'grade_id',
    formType: 'select',
    search: true,
    dict: {
      data: dictStore.getDict?.grade,
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
    width: 100,
  },
  {
    title: '科目',
    dataIndex: 'subject_id',
    formType: 'select',
    search: true,
    dict: {
      data: dictStore.getDict?.subject,
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
    width: 100,
  },
  {
    title: '试题题干',
    dataIndex: 'ques_stem',
    formType: 'editor',
    hide: true,
    rules: {
      required: true,
      message: '请输入试题题干',
    },
  },
  {
    title: '选项',
    dataIndex: 'ques_option',
    formType: 'editor',
    hide: true,
  },
  {
    title: '正确答案',
    dataIndex: 'right_answer',
    formType: 'editor',
    hide: true,
    rules: {
      required: true,
      message: '请输入正确答案/填空题：答案验证规则1完全一致2仅顺序一致3仅供参考4未设置',
    },
  },
  {
    title: '试题解析',
    dataIndex: 'ques_analysis',
    formType: 'editor',
    hide: true,
  },
  {
    title: '试题难度',
    dataIndex: 'ques_difficulty',
    formType: 'select',
    search: true,
    dict: {
      data: [
        { title: '易', key: 1 },
        { title: '中', key: 2 },
        { title: '难', key: 3 },
      ],
      translation: true,
      props: { label: 'title', value: 'key' },
    },
    width: 100,
  },
  {
    title: '创建人',
    dataIndex: 'created_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '修改人',
    dataIndex: 'updated_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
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

async function handleCopyQues(record: Recordable) {
  const data = { ...record }
  delete data.id
  await useApi.ai.aiQuestion.save(data)
  Message.success('复制成功!')
  await crudRef.value?.refresh()
}
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #tableBeforeButtons>
        <a-button
          v-auth="['ai:question:save']"
          type="primary"
          class="mt-2 w-full lg:mt-0 lg:w-auto"
          @click="openAdd"
        >
          <icon-plus />
          新增
        </a-button>
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-popconfirm v-if="isSaveAuth" content="确定要复制该条数据吗?" position="bottom" @ok="handleCopyQues(record)">
          <a-link type="primary">
            <icon-copy /> 复制
          </a-link>
        </a-popconfirm>
        <a-link
          v-auth="['ai:question:update']"
          type="primary"
          @click="editAction(record)"
        >
          <icon-edit /> 编辑
        </a-link>
      </template>
    </MaCrud>
    <AiQuestionEdit ref="editRef" @success="onModalSuccess" />
  </div>
</template>
