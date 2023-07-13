<template>
  <div class="ma-content-block min-h-full justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :columns="columns" :crud="crud">
      <template #operationBeforeExtend="{ record }">
        <a-link v-auth="['users:list:signup']" type="primary" @click="onSignup(record)">
          报名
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
      </template>
    </ma-crud>
    <DetailModal @register="registerDrawer" @success="handleSuccess" />
    <SignupModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>

<script lang="tsx" setup>
import { Message } from '@arco-design/web-vue'
import { useDrawer } from '@cps/drawer'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useModal } from '@cps/modal'
import SignupModal from './components/signupModal.vue'
import DetailModal from '@/views/users/list/components/modal/detailModal.vue'
import { formatToDateTime, isMobile } from '@/utils'
import { useDictStore } from '@/store'
import type { UserInfoType } from '@/types/users'
import { useApi } from '@/api'

// modal成功回调
function handleSuccess() {
  crudRef.value.refresh()
}

// 重置密码
async function initPassword(record) {
  const { id } = record
  const { success, message } = await useApi.users.user.initUserPassword(id)
  success && Message.success(message)
}

// 注册
const [registerModal, { openModal }] = useModal()
function onSignup(record) {
  openModal(true, { record })
}

const crudRef = ref()
const dictStore = useDictStore()
const crud = reactive<BasicCrud>({
  pageLayout: 'fixed',
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.users.user.getPlatformUserList,
  isDbClickEdit: false,
  beforeRequest: (params) => {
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
  operationWidth: 160,
  add: {
    show: true,
    api: useApi.users.user.save,
    auth: ['users:list:save'],
  },
})

const [registerDrawer, { openDrawer }] = useDrawer()
const columns = reactive<BasicColumn[]>([
  {
    title: '用户姓名',
    dataIndex: 'user_name',
    formType: 'input',
    search: true,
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
                    }}>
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
    rules: [
      {
        match: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
        message: '请输入正确的手机号码',
      },
      {
        required: true,
        message: '手机号必填',
      },
    ],
    addRules: [
      {
        match: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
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
    search: false,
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
    search: true,
  },
  {
    title: '年级',
    dataIndex: 'grade_id',
    formType: 'select',
    dict: { data: dictStore.getGradeDict, translation: true, props: { label: 'title', value: 'key' } },
    search: false,
    width: 80,
    rules: { required: true, message: '年级必填' },
  },
  {
    title: '会员类型',
    dataIndex: 'vipType',
    width: 100,
    formType: 'select',
    search: false,
    addDisplay: false,
    editDisplay: false,
    dict: { data: dictStore.getVipTypeDict, translation: true, props: { label: 'title', value: 'key' } },
    customRender: ({ record }) => {
      const vipType = record?.vip_type?.vipType ?? 0
      const color = ['gray', 'purple', 'orangered', 'arcoblue']
      const label = dictStore.getVipTypeDict.find(item => +item.key === +vipType)?.title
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
    search: false,
    addDisplay: false,
    editDisplay: false,
    dict: { data: dictStore.getUserTypeDict, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '用户类型必填' },
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    width: 100,
    search: false,
    align: 'center',
    editDefaultValue: '1',
    addDefaultValue: '1',
    addDisplay: false,
    editDisplay: false,
    dict: { data: dictStore.getStatusDict, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '状态必填' },
    customRender: ({ record }) => {
      const color = ['red', 'arcoblue']
      return (
              <A-Tag color={color[record.status]} bordered>
                  {record.status === '1' ? '正常' : '禁用'}
              </A-Tag>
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
    search: false,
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
</script>

<script lang="tsx">
export default { name: 'users:list:platformUser' }
</script>
