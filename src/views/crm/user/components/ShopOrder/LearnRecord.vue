<script setup lang="tsx">
import type { CrmStudyRecordItem } from '@/api/crm/crmStudyRecord.ts'
import type { UserInfoType } from '@/types/users.ts'

defineOptions({ name: 'LearnRecord' })
const userInfo = inject<Ref<UserInfoType>>('userInfo')
console.log(userInfo)
const columns = reactive([
  { title: '姓名', dataIndex: 'name', width: 110 },
  { title: '电话', dataIndex: 'phone', width: 130 },
  { title: '辅导老师', dataIndex: 'tutor_teacher', width: 140 },
  { title: '销售老师', dataIndex: 'sales_teacher', width: 130 },
  { title: '主讲老师', dataIndex: 'main_teacher', width: 120 },
  { title: '年级', dataIndex: 'grade', width: 120 },
  { title: '备注', dataIndex: 'remark', width: 140 },
  {
    title: '2月27日（开营典礼）',
    children: [
      { title: '进教室时间', dataIndex: 'birthday', width: 130 },
      { title: '离开教室时间', dataIndex: 'birthday', width: 130 },
      { title: '直播时长', dataIndex: 'birthday', width: 100 },
      { title: '回放时长', dataIndex: 'birthday', width: 100 },
      { title: '互动次数', dataIndex: 'birthday', width: 100 },
    ],
  },
  {
    title: '3月3日（第一节课）',
    children: [
      {
        title: '进教室时间',
        dataIndex: 'birthday',
        width: 130,
      },
      {
        title: '离开教室时间',
        dataIndex: 'birthday',
        width: 130,
      },
      {
        title: '直播时长',
        dataIndex: 'birthday',
        width: 100,
      },
      {
        title: '回放时长',
        dataIndex: 'birthday',
        width: 100,
      },
      {
        title: '互动次数',
        dataIndex: 'birthday',
        width: 100,
      },
    ],
  },
])
const tableData = ref<CrmStudyRecordItem[]>([])

const { onSuccess } = useRequest(() => useApi.crm.crmStudyRecord.list({ user_id: userInfo!.value.id }))
onSuccess(({ data }) => {
  tableData.value = data.data
})
</script>

<template>
  <div class="">
    <!-- 表格 -->
    <div>
      <a-table
        :columns="columns"
        :data="tableData"
        :bordered="{ wrapper: true, cell: true }"
        :pagination="false"
      />
    </div>
  </div>
</template>

<style scoped>

</style>
