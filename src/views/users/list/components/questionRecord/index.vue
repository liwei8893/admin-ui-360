<template>
  <div class="min-h-full justify-between px-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { formatToDateTime } from '@/utils'
import { useApi } from '@/api'
import type { UserInfoType } from '@/types/users'

const props = defineProps<{ userInfo?: UserInfoType }>()

const crudRef = ref()

const crud = reactive<BasicCrud>({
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
  api: useApi.question.history.getList,
  beforeRequest: (params) => {
    params.withQuestion = true
    params.user_id = props.userInfo?.id
    params.orderBy = ['created_at']
    params.orderType = ['desc']
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.created_at = formatToDateTime(item.created_at)
      item.updated_at = formatToDateTime(item.updated_at)
    })
  },
  export: {
    show: true,
    url: 'question/history/export',
    auth: ['question:history:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '课程名称',
    dataIndex: 'question.knows.name',
  },
  {
    title: '题目标题',
    dataIndex: 'question.ques_title',
  },
  {
    title: '题干',
    dataIndex: 'question.ques_stem_text',
  },
  {
    title: '科目',
    dataIndex: 'question.question_subject.label',
  },
  {
    title: '类型',
    dataIndex: 'question.question_type.label',
  },
  {
    title: '正确答案',
    dataIndex: 'question.right_answer',
    customRender: ({ record }) => {
      if (record?.question?.ques_type === 6)
        return JSON.parse(record.question.ques_option).map(item => item.content).join()

      return record?.question?.right_answer ?? ''
    },
  },
  {
    title: '答案',
    dataIndex: 'user_answer',
    formType: 'input',
    search: false,
    customRender: ({ record }) => {
      if (record?.question?.ques_type === 6)
        return record.user_answer.split('$$$').join()

      return record.user_answer
    },
  },
  {
    title: '是否正确',
    dataIndex: 'is_right',
    formType: 'select',
    dict: {
      data: [
        { label: '正确', code: '1' },
        { label: '错误', code: '0' },
      ],
      translation: true,
      props: { label: 'label', value: 'code' },
    },
    search: false,
  },
  {
    title: '错题本',
    dataIndex: 'is_collect',
    formType: 'select',
    dict: {
      data: [
        { label: '收藏', code: '1' },
        { label: '未收藏', code: '0' },
      ],
      props: { label: 'label', value: 'code' },
      translation: true,
    },
    search: true,
  },
  {
    title: '做题时间',
    dataIndex: 'created_at',
    formType: 'range',
    addDisplay: false,
    editDisplay: false,
    search: true,
    hide: false,
    width: 180,
  },
])
</script>

<script lang="tsx">
export default { name: 'QuestionRecord' }
</script>

<style scoped></style>
