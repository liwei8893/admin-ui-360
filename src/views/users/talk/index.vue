<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { formatToDateTime } from '@/utils'
import DetailModal from '@/views/users/sun/components/DetailModal.vue'
import TeacherCommentModal from '@/views/users/talk/components/TeacherCommentModal.vue'
import { Message } from '@arco-design/web-vue'
import VideoPreview from '@cps/basic/src/VideoPreview.vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'

const { talk } = useApi.course
const crudRef = ref<InstanceType<typeof MaCrud>>()

const [registerModal, { openModal }] = useModal()
const [registerDetailModal, { openModal: openDetailModal }] = useModal()

async function onPass(record) {
  const params = { status: 1 }
  await talk.update(record.id, params)
  Message.success('操作成功')
  await crudRef.value?.refresh()
}
async function onReject(record) {
  const params = { status: 0 }
  await talk.update(record.id, params)
  Message.success('操作成功')
  await crudRef.value?.refresh()
}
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
  beforeRequest: (params) => {
    params.withUser = true
    params.withCoursePeriod = true
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  api: talk.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.created_at = formatToDateTime(item.created_at)
    })
  },
  add: {
    show: false,
    api: talk.save,
    auth: ['course:talk:save'],
  },
  edit: {
    show: false,
    api: talk.update,
    auth: ['course:talk:update'],
  },
  delete: {
    show: false,
    api: talk.deletes,
    auth: ['course:talk:delete'],
  },
  export: { show: true, url: 'course/talk/export', auth: ['course:talk:export'] },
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
    dataIndex: 'url',
    formType: 'input',
    search: false,
    customRender: ({ record }) => {
      return <a-link onClick={() => openModal(true, record)}>查看详情</a-link>
    },
  },
  {
    title: '点评',
    dataIndex: 'teacher_comment',
    formType: 'input',
    search: false,
    customRender: ({ record }) => {
      return record.teacher_comment ? <a-link onClick={() => openDetailModal(true, record.teacher_comment)}>查看详情</a-link> : <span>无内容</span>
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
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'range',
    addDisplay: false,
    editDisplay: false,
    search: true,
    width: 180,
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
export default { name: 'course:talk' }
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
    <VideoPreview @register="registerModal" />
    <DetailModal @register="registerDetailModal" />
    <TeacherCommentModal ref="teacherCommentRef" />
  </div>
</template>
