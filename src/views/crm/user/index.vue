<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import { trim } from 'lodash-es'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToDateTime, isMobile } from '@/utils'
import { auth } from '@/utils/common.ts'
import BatchDistro from '@/views/crm/user/components/BatchDistro.vue'
import DetailModal from './components/DetailModal.vue'
import Import from './components/Import.vue'

defineOptions({
  name: 'crm:user',
})

const searchMobile = useRouteQuery<string | undefined>('mobile')

const crudRef = useTemplateRef('crudRef')
const dictStore = useDictStore()
const selected = ref<number[]>([])

const detailModal = useTemplateRef('detailModal')
const crud = reactive<BasicCrud>({
  pageLayout: 'fixed',
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.crm.user.index,
  isDbClickEdit: false,
  rowSelection: {
    showCheckedAll: true,
  },
  beforeRequest: (params) => {
    if (searchMobile.value) {
      params.mobile = searchMobile.value
    }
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
    if (searchMobile.value && tableData[0]) {
      detailModal.value?.open(tableData[0])
    }
  },
  operationColumn: false,
  operationWidth: 280,
  add: {
    show: true,
    api: useApi.users.user.save,
    auth: ['users:list:save'],
  },
  export: { show: true, url: 'users/list/export', auth: ['users:list:export'] },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '模糊搜索',
    dataIndex: 'keywords',
    formType: 'input',
    search: true,
    hide: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '用户姓名',
    dataIndex: 'user_name',
    formType: 'input',
    width: 150,
    ...!isMobile && { fixed: 'left' },
    customRender: ({ record }) => {
      return (
        <A-Link
          type="primary"
          onClick={() => {
            detailModal.value?.open(record)
          }}
        >
          {record.user_name}
        </A-Link>
      )
    },
  },
  {
    title: '手机号',
    dataIndex: 'mobile',
    formType: 'input',
    search: false,
    width: 130,
    editReadonly: true,
    customRender: ({ record }) => {
      return <span class="select-all">{record.mobile}</span>
    },
    addRules: [
      {
        match: /^1[3-9|]\d{9}$/,
        message: '请输入正确的手机号码',
      },
      {
        required: true,
        message: '手机号必填',
      },
      {
        validator: (value, cb) => {
          return new Promise<void>((resolve) => {
            if (!value) {
              resolve()
              return
            }

            useApi.users.user.hasMobile(value).then((res) => {
              if (res.data.status)
                cb('手机号已存在')
              resolve()
            })
          })
        },
      },
    ],
  },
  {
    title: '客户级别',
    dataIndex: 'customer_level',
    formType: 'select',
    search: true,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    dict: { data: dictStore.getDict?.CustomerLevel, props: { label: 'title', value: 'key' }, translation: true },
  },
  {
    title: '所属平台',
    dataIndex: 'platform',
    formType: 'select',
    search: true,
    align: 'center',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    searchDefaultValue: undefined,
    width: 100,
    rules: { required: true, message: '所属平台必填' },
  },
  {
    title: '平台编号',
    dataIndex: 'old_platform',
    width: 100,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '年级',
    dataIndex: 'grade_id',
    formType: 'select',
    dict: { data: dictStore.getDict?.grade, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 80,
    rules: [{ required: true, message: '年级必填' }, {
      validator: (value, cb) => {
        if (value === '0')
          cb('年级必填')
      },
    }],
  },
  {
    title: '会员类型',
    dataIndex: 'vipType',
    width: 100,
    formType: 'select',
    search: false,
    addDisplay: false,
    editDisplay: false,
    dict: { data: dictStore.getDict?.vipType, translation: true, props: { label: 'title', value: 'key' } },
    customRender: ({ record }) => {
      const vipType = record?.vip_type?.vipType ?? 0
      const color = ['gray', 'purple', 'orangered', 'arcoblue']
      const label = dictStore.getDict?.vipType.find(item => +item.key === +vipType)?.title
      return (
        <A-Tag color={color[vipType]} bordered>
          {label}
        </A-Tag>
      )
    },
  },
  {
    title: '搜索类型',
    dataIndex: 'search_type',
    width: 100,
    formType: 'select',
    search: true,
    addDisplay: false,
    editDisplay: false,
    hide: true,
    dict: {
      data: [
        { label: '今日新数据', value: 1 },
        { label: '本周新数据', value: 2 },
        { label: '今日跟进', value: 3 },
        { label: '本周跟进', value: 4 },
      ],
    },
    searchDefaultValue: 1,
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    width: 100,
    search: true,
    align: 'center',
    editDefaultValue: '1',
    addDefaultValue: '1',
    addDisplay: false,
    editDisplay: false,
    dict: { data: dictStore.getDict?.data_status, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '状态必填' },
    customRender: ({ record }) => {
      return (
        <A-Switch
          checkedValue={1}
          uncheckedValue={0}
          disabled
          defaultChecked={record.status === '1'}
        />
      )
    },
  },
  {
    title: '负责人',
    dataIndex: 'created_name',
    formType: 'input',
    width: 140,
    hide: false,
    addDisplay: false,
    editDisplay: false,
    customRender: ({ record }) => {
      const color = record.created_by === 0 ? 'red' : 'arcoblue'
      const label = record.created_by === 0 ? '未分配' : record.created_name
      return (
        <A-Tag color={color} bordered>
          {label}
        </A-Tag>
      )
    },
  },
  {
    title: '是否分配',
    dataIndex: 'has_created_by',
    formType: 'select',
    addDisplay: false,
    editDisplay: false,
    dict: { data: [{ title: '未分配', key: 1 }, { title: '已分配', key: 2 }], translation: true, props: { label: 'title', value: 'key' } },
    width: 140,
    search: true,
    hide: true,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'textarea',
    width: 180,
    hide: true,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    addDisplay: false,
    editDisplay: false,
    search: true,
    width: 180,
    formType: 'range',
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    width: 180,
  },
])

const isBatchDistro = auth('crm:user:batchDistro')
const batchDistroRef = useTemplateRef('batchDistroRef')
function onBatchDistro() {
  if (!selected.value.length) {
    Message.info('请选择需要分配的用户')
    return
  }
  batchDistroRef.value?.open({ ids: selected.value })
}

async function onCancelBatchDistro() {
  if (!selected.value.length) {
    Message.info('请选择需要取消分配的用户')
    return
  }
  await useApi.crm.user.batchDistro({
    adminId: 0,
    userIds: selected.value,
  })
  Message.success('取消分配成功')
  crudRef.value?.refresh()
}

function handleSearchReset() {
  selected.value = []
  searchMobile.value = undefined
}

function handleOk() {
  crudRef.value?.refresh()
}

const importRef = useTemplateRef('importRef')
function handleImport() {
  importRef.value?.open()
}
</script>

<template>
  <div class="ma-content-block min-h-full justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" v-model:selected-keys="selected" :columns="columns" :crud="crud" @search-reset="handleSearchReset">
      <template #tableAfterButtons>
        <a-button v-auth="['users:list:save']" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="handleImport">
          <icon-import />
          导入
        </a-button>
        <a-button v-auth="['crm:user:batchDistro']" type="outline" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="onBatchDistro">
          批量分配
        </a-button>
        <a-popconfirm content="确定要取消分配吗?" position="top" @ok="onCancelBatchDistro">
          <a-button v-auth="['crm:user:batchDistro']" type="outline" status="warning" class="mt-2 w-full lg:mt-0 lg:w-auto">
            取消分配
          </a-button>
        </a-popconfirm>
      </template>
    </ma-crud>
    <BatchDistro v-if="isBatchDistro" ref="batchDistroRef" @ok="handleOk" />

    <DetailModal ref="detailModal" />
    <Import ref="importRef" @ok="handleOk" />
  </div>
</template>
