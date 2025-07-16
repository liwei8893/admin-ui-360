<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToDateTime } from '@/utils'
import { auth } from '@/utils/common'
import QuestionModal from '@/views/question/list/QuestionModal.vue'

defineOptions({
  name: 'question:list',
})

const { question } = useApi
const dictStore = useDictStore()
const crudRef = ref<InstanceType<typeof MaCrud>>()

async function onUpdateSort(record) {
  const res = await question.list.update(record.id, { sort: record.sort })
  res.success && Message.success(res.message)
}

const [registerModal, { openModal }] = useModal()
function openAdd() {
  openModal(true, {})
}
function editAction(record) {
  openModal(true, { record })
}
function onModalSuccess() {
  crudRef.value?.refresh()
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
    params.orderBy = ['id']
    params.orderType = ['desc']
    params.withTags = true
  },
  api: question.list.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.classify_id = String(item.classify_id)
      item.ques_type = String(item.ques_type)
      item.knows_id = Number(item.knows_id)
      item.created_at = formatToDateTime(item.created_at)
      item.updated_at = formatToDateTime(item.updated_at)
    })
  },
  add: {
    show: false,
    api: question.list.save,
    auth: ['question:list:save'],
  },
  edit: {
    show: false,
    api: question.list.update,
    auth: ['question:list:update'],
  },
  delete: {
    show: true,
    api: question.list.deletes,
    auth: ['question:list:delete'],
  },
})
const isUpdateAuth = auth('question:list:update')
const isSaveAuth = auth('question:list:save')

const columns = reactive<BasicColumn[]>([
  {
    title: '试题ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '标题',
    dataIndex: 'ques_title',
    formType: 'input',
    search: true,
    width: 180,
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
    title: '文本题干',
    dataIndex: 'ques_stem_text',
    formType: 'input',
    search: true,
    width: 180,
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
    title: '所属题库',
    dataIndex: 'knows_id',
    formType: 'select',
    search: true,
    dict: {
      data: dictStore.getKnowDict,
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
    width: 220,
  },
  {
    title: '分类ID',
    dataIndex: 'classify_id',
    formType: 'select',
    search: true,
    dict: {
      data: dictStore.getDict?.questionSubject,
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '父级ID',
    dataIndex: 'parent_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '试题来源',
    dataIndex: 'channel',
    formType: 'select',
    search: true,
    dict: {
      data: [
        { title: '每日一题', key: 1 },
        { title: '测一测', key: 2 },
      ],
      translation: true,
      props: { label: 'title', value: 'key' },
    },
  },
  {
    title: '试题题干',
    dataIndex: 'ques_stem',
    formType: 'input',
    search: false,
    hide: true,
  },
  {
    title: '选项/问题参考答案/填空题：参考答案',
    dataIndex: 'ques_option',
    formType: 'input',
    search: false,
    hide: true,
  },
  {
    title: '正确答案/填空题：答案验证规则1完全一致2仅顺序一致3仅供参考4未设置',
    dataIndex: 'right_answer',
    formType: 'input',
    search: false,
    hide: true,
  },
  {
    title: '试题解析',
    dataIndex: 'ques_analysis',
    formType: 'input',
    search: false,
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
    title: '创建人',
    dataIndex: 'created_id',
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
    width: 180,
  },
  {
    title: '修改人',
    dataIndex: 'updated_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '修改时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    width: 180,
  },
  {
    title: '知识点文本',
    dataIndex: 'knows_text',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
])

async function handleCopyQues(record: Recordable) {
  const data = { ...record }
  delete data.id
  if (data.ques_option)
    data.ques_option = JSON.parse(record.ques_option)

  if (data.ques_analysis)
    data.ques_analysis = unescape(record.ques_analysis)

  if (data.tags.length)
    data.tag = record.tags.map(item => item.id)

  await question.list.save(data)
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
          v-auth="['question:list:save']"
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
          v-auth="['question:list:update']"
          type="primary"
          @click="editAction(record)"
        >
          <icon-edit /> 编辑
        </a-link>
      </template>
    </MaCrud>
    <QuestionModal @register="registerModal" @success="onModalSuccess" />
  </div>
</template>
