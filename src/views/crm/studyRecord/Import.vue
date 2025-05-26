<script setup lang="ts">
import type { TableColumnData } from '@arco-design/web-vue'
import type { ExcelData } from '@cps/excel'
import type { CrmStudyRecordItem } from '@/api/crm/crmStudyRecord.ts'
import ImportExcel from '@cps/excel/src/ImportExcel.vue'
import { useApi } from '@/api'
import { dateUtil } from '@/utils'

const showModal = ref(false)
const columns: TableColumnData = [
  { dataIndex: 'user_id', title: '用户ID' },
  { dataIndex: 'name', title: '姓名' },
  { dataIndex: 'phone', title: '电话' },
  { dataIndex: 'tutor_teacher', title: '辅导老师' },
  { dataIndex: 'sales_teacher', title: '销售老师' },
  { dataIndex: 'main_teacher', title: '主讲老师' },
  { dataIndex: 'grade', title: '年级' },
  { dataIndex: 'remark', title: '备注' },
  { dataIndex: 'course_name', title: '课程名称' },
  { dataIndex: 'lesson_name', title: '课次名称' },
  { dataIndex: 'enter_class_time', title: '进教室时间' },
  { dataIndex: 'leave_class_time', title: '离开教室时间' },
  { dataIndex: 'live_duration', title: '直播时长' },
  { dataIndex: 'playback_duration', title: '回放时长' },
  { dataIndex: 'interaction_count', title: '互动次数' },
]
const tableData = ref<CrmStudyRecordItem[]>([])
async function handleExcel(data: ExcelData<Recordable>[]) {
  const results = data[0]?.results
  // 获取用户id映射
  const mobiles = results?.map(item => item['手机号'].replace(/[\u200B-\u200D\uFEFF]/g, ''))
  if (!mobiles) {
    Message.error('请导入手机号')
    return
  }
  const { data: userData } = await useApi.users.user.idListByMobiles(mobiles)

  const importData = results?.map(item => ({
    user_id: userData?.find((user: any) => user.mobile === item['手机号']?.replace(/[\u200B-\u200D\uFEFF]/g, ''))?.id,
    name: item['学生姓名']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    phone: item['手机号']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    tutor_teacher: item['邀约']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    sales_teacher: item['销售']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    main_teacher: item['主讲老师']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    grade: item['年级']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    remark: item['备注']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    course_name: item['课程名称']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    lesson_name: item['课次名称']?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
    enter_class_time: item['登录时间'] && dateUtil(item['登录时间']).format('YYYY-MM-DD HH:mm:ss'),
    leave_class_time: item['最后登录时间'] && dateUtil(item['最后登录时间']).format('YYYY-MM-DD HH:mm:ss'),
    live_duration: item['直播时长'] && dateUtil(item['直播时长']).subtract(43, 'second').format('H:mm:ss'),
    playback_duration: item['回放时长'] && dateUtil(item['回放时长']).subtract(43, 'second').format('H:mm:ss'),
    interaction_count: item['互动次数'],
  }))
  tableData.value = importData as unknown as CrmStudyRecordItem[]
}

async function handleImport(done: (closed: boolean) => void) {
  if (!tableData.value.length) {
    Message.error('请先导入数据')
    done(false)
    return
  }
  // 忽略所有没有user_id的数据
  const insertData = tableData.value.filter(item => item.user_id)
  if (!insertData.length) {
    Message.error('没有合规的数据')
    done(false)
    return
  }
  await useApi.crm.crmStudyRecord.batchSave(insertData)
  Message.success('导入成功')
  done(true)
}

function open() {
  showModal.value = true
}
function handleClose() {
  tableData.value = []
}
defineExpose({
  open,
})
</script>

<template>
  <a-modal v-model:visible="showModal" title="导入" fullscreen ok-text="确认导入" :on-before-ok="handleImport" @close="handleClose">
    <div>
      <div class="flex items-center justify-between pb-2">
        <div>
          <a-alert>用户ID为空表示系统没有当前手机号的用户,导入时会忽略该条数据</a-alert>
        </div>
        <ImportExcel @success="handleExcel">
          <a-button type="primary">
            <span>导入</span>
            <template #icon>
              <icon-import />
            </template>
          </a-button>
        </ImportExcel>
      </div>
      <a-table :columns="columns" :data="tableData" :pagination="false" />
    </div>
  </a-modal>
</template>

<style scoped>

</style>
