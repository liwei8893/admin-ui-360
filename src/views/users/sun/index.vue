<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import TeacherCommentModal from '@/views/users/sun/components/TeacherCommentModal.vue'
import { Message } from '@arco-design/web-vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'
import DetailModal from './components/DetailModal.vue'

const { sun } = useApi.course
const crudRef = ref<InstanceType<typeof MaCrud>>()

const [registerModal, { openModal }] = useModal()

async function onPass(record) {
  const params = { status: 1 }
  await sun.update(record.id, params)
  Message.success('操作成功')
  await crudRef.value?.refresh()
}
async function onReject(record) {
  const params = { status: 0 }
  await sun.update(record.id, params)
  Message.success('操作成功')
  await crudRef.value?.refresh()
}
const crud = reactive<BasicCrud>({
  rowSelection: false,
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
    params.withUser = true
    params.withCoursePeriod = true
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: sun.getList,
  afterRequest: (data) => {
    data.forEach((item) => {})
  },
  add: {
    show: false,
    api: sun.save,
    auth: ['course:sun:save'],
  },
  edit: {
    show: false,
    api: sun.update,
    auth: ['course:sun:update'],
  },
  delete: {
    show: false,
    api: sun.deletes,
    auth: ['course:sun:delete'],
  },
  export: { show: true, url: 'course/sun/export', auth: ['course:sun:export'] },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '内容',
    dataIndex: 'html',
    formType: 'input',
    search: false,
    customRender: ({ record }) => {
      return <a-link onClick={() => openModal(true, record.html)}>查看详情</a-link>
    },
  },
  {
    title: '点评',
    dataIndex: 'teacher_comment',
    formType: 'input',
    search: false,
    customRender: ({ record }) => {
      return record.teacher_comment ? <a-link onClick={() => openModal(true, record.teacher_comment)}>查看详情</a-link> : <span>无内容</span>
    },
  },
  {
    title: '用户名称',
    dataIndex: 'user.user_name',
    formType: 'input',
    search: true,
    display: false,
  },
  {
    title: '手机号',
    dataIndex: 'user.mobile',
    formType: 'input',
    search: true,
    display: false,
    width: 140,
  },
  {
    title: '课程名称',
    dataIndex: 'course_period.course_basis.title',
    formType: 'input',
    search: false,
    display: false,
    width: 200,
  },
  {
    title: '章节名称',
    dataIndex: 'course_period.title',
    formType: 'input',
    search: false,
    display: false,
    width: 200,
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    multiple: false,
    searchDefaultValue: '2',
    dict: {
      data: [
        {
          label: '待审核',
          value: '2',
        },
        {
          label: '通过',
          value: '1',
        },
        {
          label: '不通过',
          value: '0',
        },
      ],
      translation: true,
    },
  },
  {
    title: '',
    dataIndex: 'created_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'updated_by',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'created_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'deleted_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
])

const teacherCommentRef = ref<InstanceType<typeof TeacherCommentModal>>()
function onComment(record: Recordable) {
  teacherCommentRef.value?.openModel(record)
}
</script>

<script lang="tsx">
export default { name: 'course:sun' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationCell="{ record }">
        <a-link @click="onComment(record)">
          点评
        </a-link>
        <a-link @click="onPass(record)">
          通过
        </a-link>
        <a-link status="danger" @click="onReject(record)">
          拒绝
        </a-link>
      </template>
    </MaCrud>
    <DetailModal @register="registerModal" />
    <TeacherCommentModal ref="teacherCommentRef" />
  </div>
</template>
