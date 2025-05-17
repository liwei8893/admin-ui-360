<script setup lang="tsx">
import type { UserInfoType } from '@/types/users.ts'

defineOptions({ name: 'LearnRecord' })
const userInfo = inject<Ref<UserInfoType>>('userInfo')
const height = inject<ComputedRef<number>>('crmUserDetailModalHeight')

const tableHeight = computed(() => height?.value ? height.value - 555 : 200)
const columns = reactive([
  { title: '姓名', dataIndex: 'name', width: 110 },
  { title: '电话', dataIndex: 'phone', width: 130 },
  { title: '辅导老师', dataIndex: 'tutor_teacher', width: 140 },
  { title: '销售老师', dataIndex: 'sales_teacher', width: 130 },
  { title: '主讲老师', dataIndex: 'main_teacher', width: 120 },
  { title: '年级', dataIndex: 'grade', width: 120 },
  { title: '课程名称', dataIndex: 'course_name', width: 200 },
  { title: '课次名称', dataIndex: 'lesson_name', width: 180 },
  { title: '进教室时间', dataIndex: 'enter_class_time', width: 180 },
  { title: '离开教室时间', dataIndex: 'leave_class_time', width: 180 },
  { title: '直播时长', dataIndex: 'live_duration', width: 100 },
  { title: '回放时长', dataIndex: 'playback_duration', width: 100 },
  { title: '互动次数', dataIndex: 'interaction_count', width: 100 },
  { title: '备注', dataIndex: 'remark', width: 140 },
])

const { data, page, total } = usePagination((page, pageSize) => useApi.crm.crmStudyRecord.getList({
  page,
  pageSize,
  user_id: userInfo!.value.id,
  orderBy: ['enter_class_time'],
  orderType: ['desc'],
}), {
  initialData: {
    items: [],
    data: {
      pageInfo: {
        total: 0,
      },
    },
  },
  total: response => response.data.pageInfo.total,
  data: response => response.data.items,
  initialPage: 1,
  initialPageSize: 10,
})
function handlePageChange(value: number) {
  page.value = value
}
</script>

<template>
  <div>
    <a-table
      :columns="columns"
      :data="data"
      :bordered="{ wrapper: true, cell: true }"
      :virtual-list-props="{ height: tableHeight }"
      :scroll="{ x: '100%', y: '100%' }"
      :pagination="{ current: page, total }"
      @page-change="handlePageChange"
    />
  </div>
</template>

<style scoped>

</style>
