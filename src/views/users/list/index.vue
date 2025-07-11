<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import type { UserInfoType } from '@/types/users'
import { Message } from '@arco-design/web-vue'
import BatchResult from '@cps/batch-result/src/BatchResult.vue'
import { useDrawer } from '@cps/drawer'
import { useModal } from '@cps/modal'
import { trim } from 'lodash-es'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToDateTime, isMobile } from '@/utils'
import { auth } from '@/utils/common'
import BatchSignupModal from '@/views/users/list/components/modal/BatchSignupModal.vue'
import ChangeScoreModal from '@/views/users/list/components/modal/changeScoreModal.vue'
import Edit from './components/edit/index.vue'
import Import from './components/Import/index.vue'
import ChangeMobileModal from './components/modal/changeMobileModal.vue'
import ChangePlatformModal from './components/modal/changePlatformModal.vue'
import DetailModal from './components/modal/detailModal.vue'
import SignupModal from './components/modal/signupModal.vue'

// 批量报名
const [registerBatchSignupModal, { openModal: openBatchSignupModal }] = useModal()
function onBatchSignup() {
  openBatchSignupModal(true, {})
}

// 变更积分
const [registerChangeScoreModal, { openModal: openChangeScoreModal }] = useModal()
function onChangeScore(record) {
  openChangeScoreModal(true, { userInfo: record })
}
// 更换手机号
const [registerChangeMobileModal, { openModal: openChangeMobileModal }] = useModal()
function onChangeMobile(record) {
  openChangeMobileModal(true, { userInfo: record })
}
function onChangeMobileSuccess() {
  crudRef.value.refresh()
}

// 更换平台
const [registerChangePlatformModal, { openModal: openChangePlatformModal }] = useModal()
function onChangePlatform() {
  openChangePlatformModal(true)
}
// 更换平台结果
const [registerBatchResultModal, { openModal: openBatchResultModal }] = useModal()
function onChangePlatformSuccess(data) {
  openBatchResultModal(true, {
    columns: [
      {
        title: '手机号',
        dataIndex: 'mobile',
      },
      {
        title: '结果',
        dataIndex: 'info',
      },
    ],
    data,
  })
}

// modal成功回调
function handleSuccess() {
  crudRef.value.refresh()
}

// 切换状态
async function switchStatus(status, record) {
  const res = await useApi.users.user.changeStatus({ id: record.id, status, statusName: 'status' })
  Message.success(res.message)
}

// 重置密码
async function initPassword(record) {
  const { id } = record
  const { success, message } = await useApi.users.user.initUserPassword(id)
  Message.success(message)
}

// 注册
const signupRef = useTemplateRef('signupRef')
function onSignup(record) {
  signupRef.value?.openModal(record)
}

const crudRef = ref()
const dictStore = useDictStore()
const crud = reactive<BasicCrud>({
  pageLayout: 'fixed',
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.users.user.getList,
  isDbClickEdit: false,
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
  operationWidth: 280,
  add: {
    show: false,
    api: useApi.users.user.save,
    auth: ['users:list:save'],
  },
  edit: {
    show: false,
    api: useApi.users.user.update,
    auth: ['users:list:update'],
  },
  import: {
    show: false,
    url: 'users/list/import',
    templateUrl: 'users/list/downloadTemplate',
    auth: ['users:list:import'],
  },
  export: { show: true, url: 'users/list/export', auth: ['users:list:export'] },
})

const [registerDrawer, { openDrawer }] = useDrawer()
const isUpdateAuth = auth('course:basis:update')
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
            openDrawer<{ record: UserInfoType }>(true, {
              record,
            })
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
    search: true,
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
    title: '所属平台',
    dataIndex: 'platform',
    formType: 'select',
    multiple: true,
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
    title: '用户类型',
    dataIndex: 'user_type',
    width: 100,
    formType: 'select',
    search: true,
    addDefaultValue: '1',
    dict: { data: dictStore.getDict?.userType, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '用户类型必填' },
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
    dict: { data: dictStore.getDict?.data_status, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '状态必填' },
    customRender: ({ record }) => {
      return (
        <A-Switch
          checkedValue={1}
          uncheckedValue={0}
          disabled={!isUpdateAuth}
          onChange={(event) => {
            switchStatus(event, record)
          }}
          defaultChecked={record.status === '1'}
        />
      )
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'textarea',
    width: 180,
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

const editRef = useTemplateRef('editRef')
function handleEdit(record: Recordable) {
  editRef.value?.openModal(record)
}
function handleAdd() {
  editRef.value?.openModal()
}

const importRef = useTemplateRef('importRef')
function handleImport() {
  importRef.value?.open()
}
</script>

<script lang="tsx">
export default { name: 'users:list' }
</script>

<template>
  <div class="ma-content-block min-h-full justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :columns="columns" :crud="crud">
      <template #tableBeforeButtons>
        <a-button v-auth="['users:list:save']" type="primary" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="handleAdd">
          <icon-plus />
          新增
        </a-button>
      </template>
      <template #tableAfterButtons>
        <a-button v-auth="['users:list:save']" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="handleImport">
          <icon-import />
          导入
        </a-button>
        <a-button v-auth="['users:batchChangePlatform']" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="onChangePlatform">
          更换平台
        </a-button>
        <a-button v-auth="['users:list:signup']" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="onBatchSignup">
          批量报名
        </a-button>
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-link v-auth="['users:list:signup']" type="primary" @click="onSignup(record)">
          报名
        </a-link>
        <a-link v-auth="['users:list:update']" type="primary" @click="handleEdit(record)">
          编辑
        </a-link>
      </template>
      <template #operationAfterExtend="{ record }">
        <div v-auth="['users:list:initUserPassword']">
          <a-popconfirm content="确定要重置密码吗?" position="top" @ok="initPassword(record)">
            <a-link type="primary">
              重置密码
            </a-link>
          </a-popconfirm>
        </div>
        <a-link v-auth="['users:changeMobile']" type="primary" @click="onChangeMobile(record)">
          换号
        </a-link>
        <a-link v-auth="['users:score:change']" type="primary" @click="onChangeScore(record)">
          积分
        </a-link>
      </template>
    </ma-crud>
    <DetailModal @register="registerDrawer" @success="handleSuccess" />
    <SignupModal ref="signupRef" @success="handleSuccess" />
    <ChangeMobileModal @register="registerChangeMobileModal" @success="onChangeMobileSuccess" />
    <ChangePlatformModal @register="registerChangePlatformModal" @success="onChangePlatformSuccess" />
    <ChangeScoreModal @register="registerChangeScoreModal" @success="handleSuccess" />
    <BatchResult @register="registerBatchResultModal" />
    <BatchSignupModal @register="registerBatchSignupModal" />
    <Edit ref="editRef" @ok="handleSuccess" />
    <Import ref="importRef" @ok="handleSuccess" />
  </div>
</template>
