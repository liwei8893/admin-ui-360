<script setup lang="tsx">
import type { CrmStudyRecordItem } from '@/api/crm/crmStudyRecord.ts'
import type { TableColumnData } from '@arco-design/web-vue'
import { useApi } from '@/api'
import { groupBy } from 'lodash-es'

const columns: TableColumnData[] = reactive([
  { title: '姓名', dataIndex: 'name', width: 110 },
  { title: '电话', dataIndex: 'phone', width: 130 },
  { title: '辅导老师', dataIndex: 'tutor_teacher', width: 140 },
  { title: '销售老师', dataIndex: 'sales_teacher', width: 130 },
  { title: '主讲老师', dataIndex: 'main_teacher', width: 120 },
  { title: '年级', dataIndex: 'grade', width: 120 },
  { title: '课程名称', dataIndex: 'course_name', width: 200 },
  { title: '备注', dataIndex: 'remark', width: 140 },
])

const initForm = {
  course_name: '世界记忆冠军班46期（高）',
}
const { form, reset } = useForm(form => useApi.crm.crmStudyRecord.getList(form), {
  initialForm: initForm,
})
const tableData = ref<CrmStudyRecordItem[]>([])
const { onSuccess, send } = useRequest(() => useApi.crm.crmStudyRecord.list({
  ...form.value,
  orderBy: ['enter_class_time'],
  orderType: ['desc'],
}), { initialData: [], immediate: false })
onSuccess(({ data }) => {
  const groupCourse = groupBy(data.data, 'lesson_name')
  Object.keys(groupCourse).forEach((key) => {
    columns.push({
      title: key,
      children: [
        { title: '进教室时间', dataIndex: `${key}.enter_class_time`, width: 180 },
        { title: '离开教室时间', dataIndex: `${key}.leave_class_time`, width: 180 },
        { title: '直播时长', dataIndex: `${key}.live_duration`, width: 100 },
        { title: '回放时长', dataIndex: `${key}.playback_duration`, width: 100 },
        { title: '互动次数', dataIndex: `${key}.interaction_count`, width: 100 },
      ],
    })
  })
  const groupData = groupBy(data.data, 'user_id') as Recordable
  for (const [key, course] of Object.entries(groupData)) {
    const groupCourse = groupBy(course, 'lesson_name')
    for (const [key1, lesson] of Object.entries(groupCourse)) {
      groupCourse[key1] = lesson[0]
    }
    groupData[key] = { ...course[0], ...groupCourse }
  }
  tableData.value = Object.values(groupData)
})

function handleReset() {
  reset()
  if (!form.value.course_name) {
    tableData.value = []
  }
}
function handleSearch() {
  if (!form.value.course_name) {
    tableData.value = []
    return
  }
  send()
}
</script>

<template>
  <div>
    <div>
      <a-form
        direction="inline"
        auto-label-width
        :model="form"
      >
        <a-row :gutter="12">
          <a-col :span="6">
            <a-form-item field="name" label="课程名称">
              <a-input v-model="form.course_name" placeholder="" />
            </a-form-item>
          </a-col>
          <a-col :span="10">
            <a-button @click="handleReset">
              清空
              <template #icon>
                <icon-delete />
              </template>
            </a-button>
            <a-button type="primary" @click="handleSearch()">
              查询
              <template #icon>
                <icon-search />
              </template>
            </a-button>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <a-table
      :columns="columns"
      :data="tableData"
      :bordered="{ wrapper: true, cell: true }"
      :virtual-list-props="{ height: 500 }"
      :scroll="{ x: '100%', y: '100%' }"
      :pagination="false"
    />
  </div>
</template>
