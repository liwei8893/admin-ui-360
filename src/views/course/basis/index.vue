<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import MaCrud from '@cps/ma-crud/index.vue'
import { useModal } from '@cps/modal'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { auth } from '@/utils/common'
import tool from '@/utils/tool'
import BuyRecordModal from '@/views/course/basis/components/BuyRecordModal.vue'
import ChapterModal from '@/views/course/basis/components/ChapterModal.vue'

const crudRef = ref()

// 购买记录
const [registerBuyRecordModal, { openModal: openBuyRecordModal }] = useModal()
function onBuyRecord(record) {
  openBuyRecordModal(true, {
    record,
  })
}

async function onUpdateSort(record) {
  const res = await useApi.course.basis.update(record.id, { sort: record.sort })
  Message.success(res.message)
}

const chapterRef = useTemplateRef('chapterRef')
async function onChapter(record) {
  chapterRef.value?.openModal(record)
}

async function switchStatus(value, record) {
  const res = await useApi.course.basis.changeCourseStatus({ id: record.id, value })
  Message.success(res.message)
}

async function switchSignup(value, record) {
  const res = await useApi.course.basis.changeStatus({ id: record.id, statusName: 'is_signup', statusValue: value })
  Message.success(res.message)
}

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.basis.getList,
  operationColumn: true,
  operationWidth: 280,
  operationColumnText: '操作',
  viewLayoutSetting: {
    width: 1200,
  },
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.withBasisGrade = true
    params.withCountChapter = true
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.season = String(item.season)
      item.course_title = String(item.course_title)
      item.subject_id = String(item.subject_id)
      item.is_signup = String(item.is_signup)
      item.states = String(item.states)
    })
  },
  beforeAdd(form) {
    form.course_sub_title = form.course_sub_title?.join(',')
  },
  beforeEdit(form) {
    form.course_sub_title = form.course_sub_title?.join(',')
  },
  isDbClickEdit: false,
  recycleApi: useApi.course.basis.getRecycleList,
  add: {
    show: true,
    api: useApi.course.basis.save,
    auth: ['course:basis:save'],
  },
  edit: {
    show: true,
    api: useApi.course.basis.update,
    auth: ['course:basis:update'],
  },
  delete: {
    show: true,
    api: useApi.course.basis.deletes,
    auth: ['course:basis:delete'],
  },
  recovery: {
    show: true,
    api: useApi.course.basis.recoverys,
    auth: ['course:basis:recovery'],
  },
  export: { show: true, url: 'course/basis/export', auth: ['course:basis:export'] },
})
const dictStore = useDictStore()
const isUpdateAuth = auth('course:basis:update')
const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    search: false,
    width: 100,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 200,
    rules: { required: true, message: '课程标题必填' },
  },
  {
    title: '显示子标题',
    dataIndex: 'is_show_sub_title',
    formType: 'radio',
    dict: { data: [{ title: '否', key: 0 }, { title: '是', key: 1 }], translation: true, props: { label: 'title', value: 'key' } },
    search: false,
    width: 200,
    hide: true,
  },
  {
    title: '子标题',
    dataIndex: 'subtitle',
    formType: 'textarea',
    search: false,
    width: 200,
    hide: true,
  },
  {
    title: '课程类型',
    dataIndex: 'course_title',
    formType: 'select',
    dict: { data: dictStore.getDict?.courseBasisType, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 100,
    rules: { required: true, message: '课程类型必填' },
    control: (val) => {
      return { season: { display: ['64', '30', '70', '71'].includes(val) }, course_sub_title: { display: val === '64' } }
    },
  },
  {
    title: '季节',
    dataIndex: 'season',
    formType: 'select',
    dict: { data: dictStore.getDict?.season, translation: true, props: { label: 'title', value: 'key' } },
    display: false,
    search: true,
    width: 100,
  },
  {
    title: '授权分类',
    dataIndex: 'course_sub_title',
    formType: 'select',
    multiple: true,
    dict: { data: dictStore.getDict?.courseBasisType, translation: true, props: { label: 'title', value: 'key' } },
    hide: false,
    width: 120,
    customRender: ({ record }) => {
      if (!record.course_sub_title) {
        return ''
      }
      const app = record.course_sub_title.split(',')
      return app.map((item: string) => {
        const label = dictStore.getDict?.courseBasisType.getTitle(item)
        return <A-Tag color="arcoblue" bordered class="ml-1">{label}</A-Tag>
      })
    },
    editDefaultValue: (record) => {
      return record.course_sub_title?.split(',') ?? []
    },
  },
  {
    title: '课程封面',
    dataIndex: 'course_cover',
    formType: 'QiniuUpload',
    accept: '.jpg,.jpeg,.png,.webp',
    search: false,
    hide: true,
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
    title: '是否上架',
    dataIndex: 'states',
    formType: 'select',
    dict: { data: dictStore.getDict?.courseStatus, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    addDisplay: false,
    editDisplay: false,
    width: 100,
    customRender: ({ record }) => {
      return (
        <A-Switch
          checkedValue={3}
          uncheckedValue={5}
          disabled={!isUpdateAuth}
          onChange={(event) => {
            switchStatus(event, record)
          }}
          defaultChecked={record.states === '3'}
        />
      )
    },
  },
  {
    title: '是否报名',
    dataIndex: 'is_signup',
    formType: 'select',
    dict: { data: dictStore.getDict?.courseSignup, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    addDisplay: false,
    editDisplay: false,
    width: 100,
    customRender: ({ record }) => {
      return (
        <A-Switch
          checkedValue={1}
          uncheckedValue={0}
          disabled={!isUpdateAuth}
          onChange={(event) => {
            switchSignup(event, record)
          }}
          defaultChecked={record.is_signup === '1'}
        />
      )
    },
  },
  {
    title: '总课时',
    dataIndex: 'chapter_count',
    addDisplay: false,
    editDisplay: false,
    width: 100,
  },
  {
    title: '年级',
    dataIndex: 'grade',
    formType: 'select',
    multiple: true,
    dict: { data: dictStore.getDict?.grade, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 100,
    editDefaultValue: (record) => {
      return record.basis_grade?.map(item => item.key)
    },
    customRender: ({ record }) => {
      return <span>{record.basis_grade?.map(item => item.title)}</span>
    },
  },
  {
    title: '科目',
    dataIndex: 'subject_id',
    formType: 'select',
    search: true,
    dict: { data: dictStore.getDict?.subject, translation: true, props: { label: 'title', value: 'key' } },
    width: 100,
  },
  {
    title: '课程价格',
    dataIndex: 'price',
    formType: 'input-number',
    search: false,
    width: 100,
    rules: { required: true, message: '课程价格必填' },
    customRender: ({ record }) => {
      return <span>{tool.groupSeparator(record.price)}</span>
    },
  },
  {
    title: '单独购买',
    dataIndex: 'is_give',
    formType: 'select',
    search: true,
    width: 100,
    addDisplay: true,
    dict: {
      data: [
        { title: '是', key: 1 },
        { title: '否', key: 0 },
      ],
      translation: true,
      props: { label: 'title', value: 'key' },
    },
  },
  {
    title: '课程会员',
    dataIndex: 'vip_type',
    formType: 'select',
    search: true,
    width: 100,
    addDisplay: false,
    dict: { data: dictStore.getDict?.vipType, translation: true, props: { label: 'title', value: 'key' } },
  },
  {
    title: '课程详情',
    dataIndex: 'detail',
    formType: 'editor',
    search: false,
    hide: true,
  },
])
</script>

<script lang="tsx">
export default { name: 'course:basis' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <MaCrud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link v-auth="['course:history:index']" type="primary" @click="onBuyRecord(record)">
          购买记录
        </a-link>
        <a-link v-auth="['course:chapter:index']" type="primary" @click="onChapter(record)">
          章节管理
        </a-link>
      </template>
    </MaCrud>
    <BuyRecordModal @register="registerBuyRecordModal" />
    <ChapterModal ref="chapterRef" />
  </div>
</template>
