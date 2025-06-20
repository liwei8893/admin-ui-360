<script setup lang="ts">
import type { TableColumnData } from '@arco-design/web-vue'
import type { ExcelData } from '@cps/excel'
import ImportExcel from '@cps/excel/src/ImportExcel.vue'
import { useApi } from '@/api'

const emit = defineEmits<{
  (e: 'ok'): void
}>()

const showModal = ref(false)
const dictStore = useDictStore()
const columns: TableColumnData = [
  { dataIndex: 'user_name', title: '姓名' },
  { dataIndex: 'grade', title: '年级' },
  { dataIndex: 'mobile', title: '手机号' },
  { dataIndex: 'platform', title: '平台编号' },
  { dataIndex: 'tip', title: '提示' },
]

interface TableData {
  user_name: string
  grade_id: string
  mobile: string
  platform: string
  tip: string
}
const tableData = ref<TableData[]>([])

const platform = ref('')
function handlePlatform() {
  if (platform.value) {
    return true
  }
  Message.error('请选择平台')
  return false
}
async function handleExcel(data: ExcelData<Recordable>[]) {
  const results = data[0]?.results
  // 获取用户id映射
  const mobiles = results?.map(item => String(item['手机号']).replace(/[\u200B-\u200D\uFEFF]/g, ''))
  if (!mobiles) {
    Message.error('请导入手机号')
    return
  }
  const { data: userData } = await useApi.users.user.idListByMobiles(mobiles)
  const importData = results?.map((item) => {
    const data = {
      user_name: String(item['姓名'])?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
      grade: String(item['年级']),
      grade_id: '',
      mobile: String(item['手机号'])?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
      platform: platform.value,
      tip: '',
    }
    // 用户是否注册
    const user = userData?.find((user: any) => user.mobile === data.mobile)
    if (user) {
      data.tip = '用户已注册'
    }
    // 验证年级列
    const gradeDict = dictStore.getDict?.grade.find(item => item.title === data.grade)
    if (!gradeDict) {
      if (data.tip) {
        data.tip += ' | '
      }
      data.tip += '年级识别错误,正确年级为一年级,二年级,三年级,四年级,五年级,六年级,七年级,八年级,九年级,高中'
    }
    else {
      data.grade_id = String(gradeDict.key)
    }
    return data
  })
  tableData.value = importData as unknown as TableData[]
}

async function handleImport(done: (closed: boolean) => void) {
  if (!tableData.value.length) {
    Message.error('请先导入数据')
    done(false)
    return
  }
  // 忽略所有没有user_id的数据
  const insertData = tableData.value.filter(item => !item.tip).map(item => ({
    mobile: item.mobile,
    grade_id: item.grade_id,
    user_name: item.user_name,
    platform: item.platform,
    user_type: '1',
    status: '1',
    remark: '',
  }))
  if (!insertData.length) {
    Message.error('没有合规的数据')
    done(false)
    return
  }
  await useApi.users.user.batchSave(insertData)
  Message.success('导入成功')
  emit('ok')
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
          <a-form-item label="导入平台">
            <a-select v-model="platform" class="w-200px" :options="dictStore.getPlatformDict.map((item) => ({ label: item.title, value: item.key }))" placeholder="请选择平台" allow-clear />
          </a-form-item>
        </div>
        <div class="flex items-center space-x-4">
          <a-alert>如果数据有错误会在提示列显示,导入时会忽略该条数据</a-alert>
          <ImportExcel :before-select-file="handlePlatform" @success="handleExcel">
            <a-button type="primary">
              <span>导入</span>
              <template #icon>
                <icon-import />
              </template>
            </a-button>
          </ImportExcel>
        </div>
      </div>
      <a-table :columns="columns" :data="tableData" :pagination="false" />
    </div>
  </a-modal>
</template>

<style scoped>

</style>
