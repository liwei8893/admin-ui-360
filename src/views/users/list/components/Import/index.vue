<script setup lang="ts">
import type { TableColumnData } from '@arco-design/web-vue'
import type { ExcelData } from '@cps/excel'
import { Message } from '@arco-design/web-vue'
import ImportExcel from '@cps/excel/src/ImportExcel.vue'
import { useApi } from '@/api'
import commonApi from '@/api/common.ts'
import tool from '@/utils/tool.ts'

const emit = defineEmits<{
  (e: 'ok'): void
}>()

const showModal = ref(false)
const dictStore = useDictStore()
const columns: TableColumnData = [
  { dataIndex: 'user_name', title: '用户名(必填)' },
  { dataIndex: 'mobile', title: '手机号(必填)' },
  { dataIndex: 'platform', title: '所属平台编号(大写)' },
  { dataIndex: 'grade', title: '年级(必填)' },
  { dataIndex: 'remark', title: '备注' },
  { dataIndex: 'tip', title: '提示' },
]

interface TableData {
  user_name: string
  grade_id: string
  mobile: string
  platform: string
  remark: string
  tip: string
}
const tableData = ref<TableData[]>([])

async function handleExcel(data: ExcelData<Recordable>[]) {
  const results = data[0]?.results
  // 获取用户id映射
  const mobiles = results?.map(item => String(item['手机号(必填)']).replace(/[\u200B-\u200D\uFEFF]/g, ''))
  if (!mobiles) {
    Message.error('请导入手机号')
    return
  }
  const { data: userData } = await useApi.users.user.idListByMobiles(mobiles)
  const importData = results?.map((item) => {
    const data = {
      user_name: String(item['用户名(必填)'])?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
      grade: String(item['年级(必填)']),
      grade_id: '',
      mobile: String(item['手机号(必填)'])?.replace(/[\u200B-\u200D\uFEFF]/g, ''),
      platform: String(item['所属平台编号(大写)']),
      remark: item['备注'] ? String(item['备注']) : '',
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
    // 验证平台列
    if (!dictStore.getPlatformDict.find(item => item.key === data.platform)) {
      if (data.tip) {
        data.tip += ' | '
      }
      data.tip += '平台识别错误'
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
    remark: item.remark || '',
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

const downloadLoading = ref(false)
async function handleDownloadTemplate() {
  try {
    downloadLoading.value = true
    const res = await commonApi.download('users/list/downloadTemplate')
    Message.success('请求成功，文件开始下载')
    await tool.download(res)
  }
  finally {
    downloadLoading.value = false
  }
}
defineExpose({
  open,
})
</script>

<template>
  <a-modal v-model:visible="showModal" title="导入" fullscreen ok-text="确认导入" :on-before-ok="handleImport" @close="handleClose">
    <div>
      <div class="flex items-center justify-between pb-2">
        <div class="flex items-center space-x-4">
          <ImportExcel @success="handleExcel">
            <a-button type="primary">
              <span>导入</span>
              <template #icon>
                <icon-import />
              </template>
            </a-button>
          </ImportExcel>
          <a-button :loading="downloadLoading" @click="handleDownloadTemplate">
            下载模板
            <template #icon>
              <icon-download />
            </template>
          </a-button>
          <a-alert>如果数据有错误会在提示列显示,导入时会忽略该条数据</a-alert>
        </div>
      </div>
      <a-table :columns="columns" :data="tableData" :pagination="false" />
    </div>
  </a-modal>
</template>

<style scoped>

</style>
