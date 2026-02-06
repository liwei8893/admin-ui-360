<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToMinuteSecond } from '@/utils'
import AddDatabase from '@/views/course/basis/components/AddDatabase.vue'
import ImportFolder from '@/views/course/basis/components/ImportFolder.vue'

const dictStore = useDictStore()
const showModal = ref(false)
const title = ref('')

const [registerVideoPreviewModal, { openModal: openVideoPreviewModal }] = useModal()
const crudRef = shallowRef<InstanceType<typeof MaCrud>>()
const { course } = useApi
const courseBasisId = ref<number>()

function handleAddEditData(form) {
  form.course_period ??= {}
  form?.teacher_id?.[0] && (form.course_period.teacher_id = form.teacher_id[0])
  form?.qiniu_url && (form.course_period.qiniu_url = form.qiniu_url)
  form?.hits && (form.course_period.hits = form.hits)
  form?.is_free !== undefined && (form.course_period.is_free = form.is_free)
  if (form.subject_id) {
    form.course_period.subject_id = form.subject_id
    form.course_period.subject_name = dictStore.getDict?.subject.getTitle(form.subject_id)
  }
}

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  showIndex: false,
  isExpand: true,
  expandAllRows: true,
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 240,
  autoRequest: false,
  api: course.chapter.getList,
  beforeAdd: (form) => {
    form.parent_id ??= 0
    form.course_basis_id = courseBasisId.value
    handleAddEditData(form)
  },
  add: {
    show: true,
    text: '新增章',
    api: course.chapter.save,
    auth: ['course:chapter:save'],
  },
  beforeEdit: (form) => {
    handleAddEditData(form)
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
const columns = reactive<BasicColumn[]>([
  {
    title: '上级ID',
    dataIndex: 'parent_id',
    hide: true,
    formType: 'input-number',
    addDefaultValue: 0,
    disabled: true,
  },
  {
    title: '章节名称',
    dataIndex: 'title',
    formType: 'input',
    width: 420,
    search: true,
    rules: { required: true },
  },
  {
    title: '主讲老师',
    dataIndex: 'teacher_id',
    formType: 'SelectUsers',
    editDefaultValue: (record) => {
      return record?.course_period?.teacher_id ? [record?.course_period?.teacher_id] : []
    },
    customRender: ({ record }) => {
      const { course_period } = record
      return <span>{course_period?.teacher?.user_name}</span>
    },
    width: 180,
    search: false,
    addDisplay: false,
  },
  {
    title: '科目',
    dataIndex: 'subject_id',
    formType: 'select',
    dict: { data: dictStore.getDict?.subject, translation: true, props: { label: 'title', value: 'key' } },
    editDefaultValue: (record) => {
      return record?.course_period?.subject_id
    },
    customRender: ({ record }) => {
      const { course_period } = record
      return <span>{course_period?.subject_name}</span>
    },
    width: 100,
    search: false,
    addDisplay: false,
  },
  {
    title: '视频地址',
    dataIndex: 'qiniu_url',
    formType: 'SelectResource',
    component: { props: { title: '选择资源', mimeType: 'video' } },
    editDefaultValue: (record) => {
      return record?.course_period?.qiniu_url
    },
    customRender: ({ record }) => {
      const { course_period } = record
      return (
        <a-link onClick={() => {
          openVideoPreviewModal(true, { url: course_period?.qiniu_url })
        }}
        >
          {course_period?.qiniu_url && '查看视频' }
        </a-link>
      )
    },
    width: 180,
    search: false,
    addDisplay: false,
  },
  {
    title: '视频时长',
    dataIndex: 'duration',
    formType: 'input',
    width: 110,
    customRender: ({ record }) => {
      return formatToMinuteSecond(record?.course_period?.duration)
    },
    search: false,
    display: false,
  },
  {
    title: '标签',
    dataIndex: 'tag',
    formType: 'SelectTag',
    editDefaultValue: (record) => {
      return record?.course_period?.tags?.map(item => item.id)
    },
    customRender: ({ record }) => {
      const { course_period } = record
      const tagNames = ref(course_period?.tags?.map(item => item.name))
      return <a-input-tag max-tag-count={3} readonly v-model={tagNames.value} />
    },
    search: false,
    width: 180,
    addDisplay: false,
  },
  {
    title: '练一练题目',
    dataIndex: 'qurstion_str',
    formType: 'SelectCourseQuestion',
    editDefaultValue: (record) => {
      const questionStr = record?.course_period?.qurstion_str
      const arr = questionStr ? questionStr.split(',') : []
      return arr.map(item => Number(item))
    },
    component: {
      props: {
        course_basis_id: courseBasisId,
        channel: 1,
      },
    },
    search: false,
    width: 180,
    addDisplay: false,
    hide: true,
  },
  {
    title: '测一测题目',
    dataIndex: 'question_period',
    formType: 'SelectCourseQuestion',
    editDefaultValue: (record) => {
      const questionArr = record?.course_period?.question_period?.map(item => item.id)
      return questionArr ?? []
    },
    component: {
      props: {
        course_basis_id: courseBasisId,
        channel: 2,
      },
    },
    search: false,
    width: 180,
    addDisplay: false,
    hide: true,
  },
  {
    title: '是否免费',
    dataIndex: 'is_free',
    formType: 'select',
    dict: { data: [{ title: '是', key: 1 }, { title: '否', key: 0 }], translation: true, props: { label: 'title', value: 'key' } },
    customRender: ({ record }) => {
      const { course_period } = record
      const title = course_period?.is_free === 1 ? '是' : '否'
      const color = course_period?.is_free === 1 ? 'orange' : 'blue'
      return <a-tag bordered color={color}>{title}</a-tag>
    },
    editDefaultValue: (record) => {
      return record?.course_period?.is_free
    },
    width: 100,
    addDisplay: false,
  },
  {
    title: '排序',
    dataIndex: 'serial_num',
    formType: 'input-number',
    width: 120,
    addDisplay: false,
  },
  {
    title: '点击量',
    dataIndex: 'hits',
    formType: 'input-number',
    width: 120,
    customRender: ({ record }) => {
      return record?.course_period?.hits ?? 0
    },
    addDefaultValue: 0,
    editDefaultValue: (record) => {
      return record?.course_period?.hits ?? 0
    },
  },
  //     files_count
  {
    title: '文件数',
    dataIndex: 'files_count',
    formType: 'input-number',
    width: 120,
    customRender: ({ record }) => {
      return record?.course_period?.files_count ?? 0
    },
    addDisplay: false,
    editDisplay: false,
  },
])

function handleDisplay(state) {
  columns.forEach((item) => {
    item.editDisplay = state
    item.addDisplay = state
  })
}

// 新增章
function openAdd() {
  handleDisplay(false)
  columns[0].addDisplay = true
  columns[0].addDefaultValue = 0
  columns[1].addDisplay = true
  crudRef.value?.maCrudForm.add()
}

function addAction(record) {
  handleDisplay(true)
  columns[0].addDefaultValue = record.id

  crudRef.value?.maCrudForm.add()
}

function editAction(record) {
  handleDisplay(record.parent_id !== 0)
  columns[0].editDisplay = true
  columns[1].editDisplay = true
  columns[1].editDefaultValue = record.title

  crudRef.value?.maCrudForm?.edit(record)
}
async function deleteAction(record) {
  const { message } = await crud?.delete?.api({ ids: [record.id] })
  Message.success(message || '删除成功！')
  await crudRef.value?.refresh()
}

function openModal(record) {
  showModal.value = true
  courseBasisId.value = record.id
  title.value = `${record.title}-章节管理`
  crud.requestParams = {
    course_basis_id: record.id,
    withCoursePeriod: true,
    // page: 1,
    // pageSize: 10,
    orderBy: ['serial_num', 'id'],
    orderType: ['asc', 'asc'],
  }
  crudRef.value?.requestData()
}

async function handleOk() {
  showModal.value = false
}
function handleClose() {
  crudRef.value?.tableRef.selectAll(false)
}

const addDatabaseRef = useTemplateRef('addDatabaseRef')
const importFolderRef = useTemplateRef('importFolderRef')

function databaseAction({ course_period }) {
  if (!course_period?.id) {
    return
  }
  addDatabaseRef.value?.openModal(course_period, courseBasisId.value)
}

function importFolderAction(record) {
  if (!courseBasisId.value) {
    return
  }
  importFolderRef.value?.openModal(courseBasisId.value, record.id)
}

function handleDatabaseSuccess() {
  crudRef.value?.refresh()
}

defineExpose({ openModal })
</script>

<script lang="tsx">
export default { name: 'ChapterModal' }
</script>

<template>
  <a-modal v-model:visible="showModal" fullscreen :title="title" v-bind="$attrs" :on-before-ok="handleOk" @close="handleClose">
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #tableButtons>
        <a-button
          v-auth="['course:chapter:save']"
          type="primary"
          class="mt-2 w-full lg:mt-0 lg:w-auto"
          @click="openAdd"
        >
          <icon-plus />
          新增章
        </a-button>
      </template>
      <!-- 操作列 -->
      <template #operationCell="{ record }">
        <a-link
          v-if="record.parent_id === 0"
          v-auth="['course:chapter:save']"
          @click="addAction(record)"
        >
          <icon-plus /> 新增
        </a-link>
        <a-link
          v-if="record.parent_id === 0"
          v-role="['superAdmin']"
          v-auth="['course:chapter:save']"
          @click="importFolderAction(record)"
        >
          <icon-download /> 导入
        </a-link>
        <a-link
          v-auth="['course:chapter:update']"
          type="primary"
          @click="editAction(record)"
        >
          <icon-edit /> 编辑
        </a-link>
        <a-link
          v-if="record.parent_id !== 0"
          v-auth="['course:chapter:update']"
          type="primary"
          @click="databaseAction(record)"
        >
          <icon-edit /> 关联资料
        </a-link>
        <a-popconfirm
          content="确定要删除该数据吗?"
          position="bottom"
          @ok="deleteAction(record)"
        >
          <a-link
            v-auth="['course:chapter:delete']"
            type="primary"
          >
            <icon-delete />删除
          </a-link>
        </a-popconfirm>
      </template>
    </MaCrud>
    <VideoPreview @register="registerVideoPreviewModal" />
    <AddDatabase ref="addDatabaseRef" @success="handleDatabaseSuccess" />
    <ImportFolder ref="importFolderRef" @success="handleDatabaseSuccess" />
  </a-modal>
</template>

<style scoped>

</style>
