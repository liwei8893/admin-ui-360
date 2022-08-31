<template>
  <div class="lg:flex justify-between px-4 min-h-full">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"></ma-crud>
  </div>
</template>

<script lang="tsx">
export default {
  name: 'CourseRecord',
}
</script>

<script lang="tsx" setup>
import { nextTick, reactive, ref, watchEffect } from 'vue'
import { useApi } from '@/api'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'

const props = defineProps({ userInfo: { type: Object, required: true } })
const crudRef = ref()

watchEffect(async () => {
  if (props.userInfo.id) {
    await nextTick()
    crudRef.value.requestData()
  }
})

const crud = reactive<BasicCrud>({
  autoRequest: false,
  beforeRequest: params => {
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
  },
  {
    title: '章节名称',
    dataIndex: 'course_period.title',
  },
  {
    title: '听课时间',
    dataIndex: 'watch_time',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 120,
    customRender: ({ record }) => <span>{`${parseInt(record.watch_time / 60 + '')}分钟`}</span>,
  },
  {
    title: '课程总时间',
    dataIndex: 'video_duration',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 120,
    customRender: ({ record }) => <span>{`${parseInt(record.video_duration / 60 + '')}分钟`}</span>,
  },
  {
    title: '听课进度',
    dataIndex: 'timeRate',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 120,
    customRender: ({ record }) => <span>{`${record.timeRate}%`}</span>,
  },
  {
    title: '首次听课时间',
    dataIndex: 'created_at',
  },
])
</script>

<style scoped></style>
