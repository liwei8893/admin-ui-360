<script lang="tsx" setup>
import type { UserInfoType } from '@/types/users'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { formatToDateTime } from '@/utils'

const props = defineProps<{ userInfo?: UserInfoType }>()

const crudRef = ref()

const crud = reactive<BasicCrud>({
  autoRequest: true,
  beforeRequest: (params) => {
    params.user_id = props.userInfo?.id
    params.withCourseBasis = true
    params.withCoursePeriod = true
    params.orderBy = ['created_at']
    params.orderType = ['desc']
  },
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
  api: useApi.users.courseRecord.getList,
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.created_at = formatToDateTime(item.created_at)
      item.updated_at = formatToDateTime(item.updated_at)
    })
  },
  export: {
    show: true,
    url: 'users/userCourseRecord/export',
    auth: ['users:userCourseRecord:export'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '课程名称',
    dataIndex: 'course_basis.title',
    width: 100,
  },
  {
    title: '章节名称',
    dataIndex: 'course_period.title',
    width: 100,
  },
  {
    title: '听课时间',
    dataIndex: 'watch_time',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 100,
    customRender: ({ record }) => <span>{`${Number.parseInt(`${record.watch_time / 60}`)}分钟`}</span>,
  },
  {
    title: '课程总时间',
    dataIndex: 'video_duration',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 100,
    customRender: ({ record }) => <span>{`${Number.parseInt(`${record.video_duration / 60}`)}分钟`}</span>,
  },
  {
    title: '听课进度',
    dataIndex: 'timeRate',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 100,
    customRender: ({ record }) => <span>{`${record.timeRate}%`}</span>,
  },
  {
    title: '首次听课时间',
    dataIndex: 'created_at',
    width: 180,
  },
  {
    title: '最后听课时间',
    dataIndex: 'updated_at',
    width: 180,
  },
])
</script>

<script lang="tsx">
export default { name: 'CourseRecord' }
</script>

<template>
  <div class="min-h-full justify-between px-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<style scoped></style>
