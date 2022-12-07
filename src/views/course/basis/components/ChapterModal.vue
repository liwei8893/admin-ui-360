<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk">
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <!-- 操作列 -->
      <template #operationCell="{ record }">
        <div v-if="record.parent_id === 0" />
      </template>
    </MaCrud>
    <VideoPreview @register="registerVideoPreviewModal" />
  </BasicModal>
</template>

<script lang="tsx" setup>
import { useModal, useModalInner } from '@cps/modal'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import BasicModal from '@cps/modal/src/BasicModal.vue'
import MaCrud from '@cps/ma-crud/index.vue'
import VideoPreview from '@cps/basic/src/VideoPreview.vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store'

const [registerVideoPreviewModal, { openModal: openVideoPreviewModal }] = useModal()
const crudRef = shallowRef<InstanceType<typeof MaCrud>>()
const { course } = useApi
const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  expandAllRows: true,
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
  autoRequest: false,
  api: course.chapter.getList,
  add: {
    show: true,
    api: course.chapter.save,
    auth: ['course:chapter:save'],
  },
  edit: {
    show: true,
    api: course.chapter.update,
    auth: ['course:chapter:update'],
  },
  delete: {
    show: true,
    api: course.chapter.deletes,
    auth: ['course:chapter:delete'],
  },
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: '章节名称',
    dataIndex: 'title',
    formType: 'input',
    width: 220,
    search: true,
  },
  {
    title: '主讲老师',
    dataIndex: 'teacher_id',
    formType: 'SelectUsers',
    editDefaultValue: (record) => {
      return [record?.course_period?.teacher_id]
    },
    customRender: ({ record }) => {
      const { course_period } = record
      return <span>{course_period?.teacher?.user_name}</span>
    },
    width: 180,
    search: true,
  },
  {
    title: '科目',
    dataIndex: 'subject_id',
    formType: 'select',
    dict: { data: dictStore.getSubjectDict, translation: true, props: { label: 'title', value: 'key' } },
    customRender: ({ record }) => {
      const { course_period } = record
      return <span>{course_period?.subject_name}</span>
    },
    width: 100,
    search: true,
  },
  {
    title: '视频地址',
    dataIndex: 'qiniu_url',
    formType: 'upload',
    type: 'video',
    customRender: ({ record }) => {
      const { course_period } = record
      return <a-link onClick={() => {
        openVideoPreviewModal(true, { url: course_period?.qiniu_url })
      }}>{course_period?.qiniu_url && '查看视频' }</a-link>
    },
    width: 180,
    search: false,
  },
  {
    title: '练一练题目',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 180,
  },
  {
    title: '测一测题目',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 180,
  },
  {
    title: '排序',
    dataIndex: 'serial_num',
    formType: 'input-number',
    width: 180,
  },
])

const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  const { record } = data
  setModalProps({ fullscreen: true, title: `${record.title}-章节管理` ?? '章节管理' })
  crud.requestParams = {
    course_basis_id: record.id,
    withCoursePeriod: true,
    page: 1,
    pageSize: 10,
  }
  crudRef.value.requestData()
})

const handleOk = async () => {
  closeModal()
}
</script>

<script lang="tsx">
export default { name: 'ChapterModal' }
</script>

<style scoped>

</style>
