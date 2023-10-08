<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" v-model:selected-keys="selected" :crud="crud" :columns="columns">
      <template #tableBeforeButtons>
        <a-button v-role="['noAudit']" type="primary" @click="onShowAudit">
          审核
        </a-button>
      </template>
    </MaCrud>
    <a-modal v-model:visible="visible" title="请输入原因" modal-class="w-full md:w-[600px]">
      <a-textarea v-model="cause" auto-size placeholder="请输入原因" />
      <template #footer>
        <a-button @click="onClose">
          取消
        </a-button>
        <a-button type="primary" status="danger" @click="onAudit(2)">
          拒绝
        </a-button>
        <a-button type="primary" :loading="passLoading" @click="onAudit(0)">
          通过
        </a-button>
      </template>
    </a-modal>
  </div>
</template>

<script lang="tsx" setup>
import { Message } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { formatToDateTime } from '@/utils'
import { useApi } from '@/api'

const { audit } = useApi.orders
const crudRef = ref<InstanceType<typeof MaCrud>>()

const selected = ref([])
const visible = ref(false)
const cause = ref('')
function onShowAudit() {
  if (!selected.value.length) {
    Message.info('请选择需要审核的信息!')
    return
  }

  visible.value = true
}
function onClose() {
  visible.value = false
}
const passLoading = ref(false)
async function onAudit(state) {
  passLoading.value = true
  const params = { ids: selected.value, audit_status: state, cause_text: cause.value }
  await audit.auditRenew(params).finally(() => passLoading.value = false)
  crudRef.value.refresh()
  Message.success('审核成功!')
  visible.value = false
}

const crud = reactive<BasicCrud>({
  rowSelection: {
    type: 'checkbox',
    showCheckedAll: true,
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
  beforeRequest: (params) => {
  },
  api: audit.renewList,
  afterRequest: (data) => {
    data.forEach((item) => {})
  },
})
const orderPayStates = [{ label: '待审核', value: 1 }, { label: '通过', value: 0 }, { label: '不通过', value: 2 }]
const orderRenewStates = [{ label: '续费', value: 1 }, { label: '修改有效期', value: 0 }]
const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '状态',
    dataIndex: 'audit_status',
    formType: 'select',
    search: true,
    multiple: false,
    dict: {
      data: orderPayStates,
      translation: true,
    },
    customRender: ({ record }) => {
      const color = { 0: 'green', 1: 'orange', 2: 'red' }
      const label = orderPayStates.find(item => item.value === record.audit_status)?.label
      return (
          <A-Tag color={color[record.audit_status]} bordered>
            {label}
          </A-Tag>
      )
    },
  },
  {
    title: '原因',
    dataIndex: 'cause_text',
    formType: 'input',
    search: false,
    display: false,
  },

  {
    title: '用户姓名',
    dataIndex: 'users.user_name',
    formType: 'input',
    search: true,
    display: false,
  },
  {
    title: '手机号',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
    display: false,
    width: 140,
  },
  {
    title: '档案编号',
    dataIndex: 'users.old_platform',
    formType: 'input',
    search: true,
    display: false,
    width: 140,
  },
  {
    title: '提交日期',
    dataIndex: 'created_at',
    formType: 'input',
    search: false,
    display: false,
    width: 190,
    customRender: ({ record }) => {
      return formatToDateTime(record.created_at)
    },
  },
  {
    title: '提交人',
    dataIndex: 'created_name',
    formType: 'input',
    search: false,
    display: false,
    width: 140,
  },
  {
    title: '课程名称',
    dataIndex: 'course.title',
    formType: 'input',
    search: false,
    display: false,
    width: 200,
  },
  {
    title: '类型',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    multiple: false,
    width: 120,
    dict: {
      data: orderRenewStates,
      translation: true,
    },
    customRender: ({ record }) => {
      const color = { 0: 'green', 1: 'orange', 2: 'red' }
      const label = orderRenewStates.find(item => item.value === record.status)?.label
      return (
          <A-Tag color={color[record.status]} bordered>
            {label}
          </A-Tag>
      )
    },
  },
  {
    title: '原有效期',
    dataIndex: 'indate_start',
    formType: 'input',
    search: false,
    display: false,
    width: 200,
  },
  {
    title: '修改后有效期',
    dataIndex: 'indate_end',
    formType: 'input',
    search: false,
    display: false,
    width: 200,
  },
  {
    title: '续费天数',
    dataIndex: 'renew_day',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
  },
  {
    title: '续费年数',
    dataIndex: 'real_year',
    formType: 'input-number',
    search: false,
    width: 120,
  },
  {
    title: '续费金额',
    dataIndex: 'money',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
  },
])
</script>

<style scoped>

</style>
