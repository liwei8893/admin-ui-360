<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToDateTime, isMobile } from '@/utils'
import { auth } from '@/utils/common.ts'
 
import { Message } from '@arco-design/web-vue'
import { trim } from 'lodash-es'
import { useDrawer } from '@cps/drawer'
import { useModal } from '@cps/modal'
import DetailModal from './components/modal/detailModal.vue'

const crudRef = useTemplateRef('crudRef')
const dictStore = useDictStore()
const selected = ref<number[]>([])
const router = useRouter()

const [registerDrawer, { openDrawer }] = useDrawer()
const crud = reactive<BasicCrud>({
  pageLayout: 'fixed',
  searchLabelWidth: '75px',
  showIndex: true,
  pk: 'id',
  api: useApi.crm.user.index,
  isDbClickEdit: false,
 rowSelection: {
    showCheckedAll: true,
  },
  beforeRequest: (params) => {
    if (params.mobile)
      params.mobile = trim(params.mobile)
    params.withVipType = true
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.created_at = formatToDateTime(item.created_at)
      item.updated_at = formatToDateTime(item.updated_at)
      item.user_type = String(item.user_type)
      item.grade_id = String(item.grade_id)
      item.status = String(item.status)
    })
  },
  operationColumn: true,
   edit: {
    show: true,
    api: "",
    auth: ['ai:question:update'],
  },
  delete: {
    show: true,
    api: "",
    auth: ['ai:question:delete'],
    
  },
  operationWidth: 120,
  export: { show: true, url: 'users/list/export', auth: ['users:list:export'] },
})

const columns = reactive<any[]>([
 
  {
    title: '跟进日期',
    dataIndex: 'user_name',
    formType: 'input',
    width: 150,
  
  },
  {
    title: '跟进日期',
    dataIndex: 'mobile',
    formType: 'input',
     
    width: 130,
    
  },
  {
    title: '跟进内容',
    dataIndex: 'platform',
    formType: 'select',
  },
  {
    title: '下次跟进日期',
    dataIndex: 'old_platform',
    width: 100 
  },
{
    title: '沟通语音',
    dataIndex: 'old_platform',
    width: 120,
    customRender: ({ record }) => {
      return (
        <audio ref="audioRef" src={record.src} preload="auto"></audio>
      )
    },
  },

])
 

function handleSearchReset() {
  selected.value = []
}

function handleOk() {
  crudRef.value?.refresh()
}

//表单
const form=reactive<any>({
  
});
</script>

<script lang="tsx">
export default { name: "crm:user" };
</script>

<template>
  <div>
    <a-form ref="formRef" :model="form" size="small">
      <a-row :gutter="[24, 24]">
        <a-col :span="12">
          <a-form-item label="跟进类型" label-col-flex="100px">
            <a-select
              placeholder="请选择"
            >
              <a-option>类型一</a-option>
              <a-option>类型二</a-option>
              <a-option>类型三</a-option>
             
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="12" label-col-flex="100px">
          <a-form-item label="下次跟进日期">
            <a-date-picker
              show-time
              :time-picker-props="{ defaultValue: '09:00:00' }"
              format="YYYY-MM-DD HH:mm:ss"
            />
            &nbsp;
            <a-button type="primary">发布</a-button>
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="[24, 24]">
        <a-col :span="24">
          <a-form-item label="跟进内容" label-col-flex="100px">
            <a-textarea style="width: 82%" placeholder="请输入" allow-clear />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </div>
  <div class="ma-content-block min-h-full justify-between p-4 lg:flex">
    <!-- 表单 -->

    <!-- CRUD 组件 -->
    <ma-crud
      ref="crudRef"
      v-model:selected-keys="selected"
      :columns="columns"
      :crud="crud"
      @search-reset="handleSearchReset"
    >
    </ma-crud>
  </div>
</template>
