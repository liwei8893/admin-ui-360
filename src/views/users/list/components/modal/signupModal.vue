<template>
  <BasicModal title="报名课程" v-bind="$attrs" @ok="handleOk" @register="registerModal">
    <template #title>
      <div class="flex items-center space-x-4">
        <span>名称:{{ userInfo?.user_name }}</span>
        <span>电话:{{ userInfo?.mobile }}</span>
        <span>平台:{{ userInfo?.platform }}</span>
      </div>
    </template>
    <ma-crud ref="crudRef" v-model:selected-keys="selected" :columns="columns" :crud="crud">
      <template #day="{ record }">
        <a-radio-group v-model="record.day">
          <a-radio :value="185" class="w-[40px]">
            半年
          </a-radio>
          <a-radio :value="365" class="w-[40px]">
            一年
          </a-radio>
          <a-radio :value="730" class="w-[40px]">
            二年
          </a-radio>
        </a-radio-group>
        <a-input-number v-model="record.day" class="w-[90px]" hide-button placeholder="天数" />
      </template>
      <template #real_year="{ record }">
        <a-input-number v-model="record.real_year" class="w-[80px]" hide-button placeholder="年数" />
      </template>
    </ma-crud>
  </BasicModal>
</template>

<script lang="tsx" setup>
import { Message } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { BasicModal, useModalInner } from '@/components/modal'
import { useDictStore } from '@/store'
import { cloneDeep } from '@/utils'

const emit = defineEmits(['success', 'register'])
const crudRef = ref()
const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: false,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.signupConfig.getList,
  autoRequest: false,
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.withCourse = true
    params.withGrade = true
    params.select = 'id,day,price,sort,title,remark,real_year'
    params.pageSize = 20
  },
  isDbClickEdit: false,
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: '标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 180,
  },
  {
    title: '关联课程',
    dataIndex: 'course_ids',
    formType: 'SelectCourse',
    width: 220,
    customRender: ({ record }) => {
      const tagData = record?.course_signup?.map(item => item.title) ?? []
      return <A-Input-Tag default-value={tagData} style={'width:210px'} max-tag-count={1} readonly />
    },
  },
  {
    title: '价格',
    dataIndex: 'price',
    search: false,
    width: 110,
    customRender: ({ record }) => {
      return <A-Input-Number hide-button v-model={record.price}></A-Input-Number>
    },
  },
  {
    title: '有效期',
    dataIndex: 'day',
    search: false,
    width: 320,
  },
  {
    title: '报名年数',
    dataIndex: 'real_year',
    search: false,
    width: 120,
  },
  {
    title: '购买年级',
    dataIndex: 'grade',
    formType: 'select',
    search: false,
    width: 190,
    customRender: ({ record }) => {
      if (!record.grade?.length && record?.grade_signup) {
        record.grade = record.grade_signup.map(item => item.key)
        delete record.grade_signup
      }

      return (
        <A-Select v-model={record.grade} placeholder="请选择年级" multiple max-tag-count={1}>
          {dictStore.getGradeDict.map(item => (
            <A-Option value={item.key}>{item.title}</A-Option>
          ))}
        </A-Select>
      )
    },
  },
  {
    title: '购买科目',
    dataIndex: 'subject',
    formType: 'select',
    search: false,
    width: 190,
    customRender: ({ record }) => {
      return (
        <A-Select v-model={record.subject} placeholder="请选择科目" multiple max-tag-count={1}>
          {dictStore.getSubjectDict.map(item => (
            <A-Option value={item.key}>{item.title}</A-Option>
          ))}
        </A-Select>
      )
    },
  },
])

const userInfo = ref()
const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  // setModalProps({ width: isMobile ? '100%' : '80%' })
  setModalProps({ fullscreen: true })
  userInfo.value = { ...data?.record }
  crudRef.value.requestData()
})

const selected = ref([])

async function handleOk() {
  const tableData = cloneDeep(crudRef.value.getTableData()).filter(item => selected.value.includes(item.id as never))
  if (!tableData.length)
    Message.error('请勾选报名课程')

  const params = tableData.map((item) => {
    item.course_signup = item.course_signup.map(signup => signup.id)
    item.userId = userInfo.value?.id
    return item
  })
  const res = await useApi.orders.signup.adminSave(params)
  res.success && Message.success(res.message)
  crudRef.value.tableRef.selectAll(false)
  closeModal()
  emit('success')
}
</script>

<script lang="tsx">
export default { name: 'SignupModal' }
</script>

<style scoped></style>
