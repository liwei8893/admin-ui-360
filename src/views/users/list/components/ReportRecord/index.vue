<script setup lang="tsx">
import type { UserInfoType } from '@/types/users'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import MaCrud from '@cps/ma-crud/index.vue'

defineOptions({ name: 'ReportRecord' })

const props = defineProps<{ userInfo?: UserInfoType }>()

const { aiAssessReport } = useApi.ai
const crudRef = ref<InstanceType<typeof MaCrud>>()

const dictStore = useDictStore()
const dictMap = reactive({
  grade_id: dictStore.getGradeDict,
  subject_id: dictStore.getSubjectDict,
  status: dictStore.getStatusDict,
  difficulty: [
    { title: '易', key: 1 },
    { title: '中', key: 2 },
    { title: '难', key: 3 },
  ],
  is_assess_done: [
    { title: '已完成', key: 1 },
    { title: '未完成', key: 0 },
  ],
})

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: false,
  },
  searchLabelWidth: '120px',
  searchLabelCols: 3,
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
    params.user_id = props.userInfo?.id
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: aiAssessReport.getList,
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
  },
  {
    title: '用户ID',
    dataIndex: 'user_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '知识点ID',
    dataIndex: 'knows_id',
    formType: 'input',
    hide: true,
  },
  {
    title: '知识点名称',
    dataIndex: 'knows_name',
    formType: 'input',
    hide: false,
    width: 130,
    customRender: ({ record }) => {
      return record.knows_name?.join(',') ?? ''
    },
  },
  {
    title: '难度',
    dataIndex: 'difficulty',
    formType: 'select',
    search: true,
    dict: { data: dictMap.difficulty, props: { label: 'title', value: 'key' }, translation: true },
  },
  {
    title: '是否完成评测',
    dataIndex: 'is_assess_done',
    formType: 'select',
    search: true,
    dict: { data: dictMap.is_assess_done, props: { label: 'title', value: 'key' }, translation: true },
    width: 130,
    customRender: ({ record }) => {
      const color = record.is_assess_done === 1 ? 'arcoblue' : 'red'
      const label = record.is_assess_done === 1 ? '已完成' : '未完成'
      return (
        <A-Tag color={color} bordered>
          {label}
        </A-Tag>
      )
    },
  },
  {
    title: '知识点总数',
    dataIndex: 'knows_count',
    formType: 'input',
    search: false,
    width: 130,
  },
  {
    title: '已掌握知识点数量',
    dataIndex: 'knows_mastered_count',
    formType: 'input',
    search: false,
    width: 150,
    hide: true,
  },
  {
    title: '未掌握知识点数量',
    dataIndex: 'knows_unmastered_count',
    formType: 'input',
    search: false,
    width: 150,
    hide: true,
  },
  {
    title: '知识点掌握率',
    dataIndex: 'knows_mastered_rate',
    formType: 'input',
    search: false,
    width: 130,
  },
  {
    title: '题目总数',
    dataIndex: 'ques_count',
    formType: 'input',
    search: false,
  },
  {
    title: '正确题目数',
    dataIndex: 'ques_correct_count',
    formType: 'input',
    search: false,
    width: 130,
    hide: true,
  },
  {
    title: '错误题目数',
    dataIndex: 'ques_incorrect_count',
    formType: 'input',
    search: false,
    width: 130,
    hide: true,
  },
  {
    title: '题目正确率',
    dataIndex: 'ques_correct_rate',
    formType: 'input',
    search: false,
    width: 130,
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

function viewReport(record: Recordable) {
  const url = `https://www.hxt360.com/ai/report/read/${record.id}`
  window.open(url, '_blank')
}
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link v-auth="['users:list:signup']" type="primary" @click="viewReport(record)">
          查看报告
        </a-link>
      </template>
    </MaCrud>
  </div>
</template>
