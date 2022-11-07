<template>
  <div class="lg:flex justify-between px-4 min-h-full">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"></ma-crud>
  </div>
</template>

<script lang="tsx">
export default {
  name: 'QuestionRecord',
}
</script>

<script lang="tsx" setup>
import { ref, reactive } from 'vue'
import { useApi } from '@/api'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'

const props = defineProps({ userInfo: { type: Object } })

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
  beforeRequest: params => {
    params.withQuestion = true
    params.user_id = props.userInfo?.id
    params.orderBy = ['created_at']
    params.orderType = ['desc']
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
  },
  {
    title: '答案',
    dataIndex: 'user_answer',
    formType: 'input',
    search: false,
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
    search: true,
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
  },
])
</script>

<style scoped></style>
