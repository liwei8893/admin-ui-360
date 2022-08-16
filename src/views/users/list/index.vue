<script lang="tsx">
export default { name: 'users:list' }
</script>

<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"> </ma-crud>
  </div>
</template>

<script setup lang="tsx">
import { ref, reactive } from 'vue'
import users from '@/api/users/users'
import { Message } from '@arco-design/web-vue'
import { useDictStore } from '@/store'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'

const crudRef = ref()
const dictStore = useDictStore()

const numberOperation = (newValue, id, numberName) => {
  users
    .numberOperation({ id, numberName, numberValue: newValue })
    .then(res => {
      res.success && Message.success(res.message)
    })
    .catch(e => {
      console.log(e)
    })
}

const switchStatus = (status, record) => {
  users
    .changeStatus({ id: record.id, status, statusName: 'status' })
    .then(res => {
      res.success && Message.success(res.message)
    })
    .catch(e => {
      console.log(e)
    })
}

const crud = reactive<BasicCrud>({
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: users.getList,
  beforeRequest: params => {
    params.withVipType = true
  },
  add: {
    show: true,
    api: users.save,
    auth: ['users:list:save'],
  },
  edit: {
    show: true,
    api: users.update,
    auth: ['users:list:update'],
  },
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
  },
  {
    title: '手机号',
    dataIndex: 'mobile',
    formType: 'input',
    search: true,
    width: 130,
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
    title: '年级',
    dataIndex: 'grade_id',
    formType: 'select',
    dict: { data: dictStore.getGradeDict, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 80,
  },
  {
    title: '会员类型',
    dataIndex: 'vipType',
    width: 100,
    formType: 'select',
    search: true,
    // addDisplay: false,
    // editDisplay: false,
    dict: { data: dictStore.getVipTypeDict, translation: true, props: { label: 'title', value: 'key' } },
    addDefaultValue: '0',
    editDefaultValue: record => record?.vip_type?.vipType ?? '0',
    customRender: ({ record }) => {
      const vipType = record?.vip_type?.vipType ?? 0
      const color = ['gray', 'purple', 'orangered', 'arcoblue']
      const label = dictStore.getVipTypeDict.find(item => +item.key === +vipType)?.title
      return (
        <a-tag color={color[vipType]} bordered>
          {label}
        </a-tag>
      )
    },
  },
  {
    title: '用户类型',
    dataIndex: 'user_type',
    width: 100,
    formType: 'select',
    search: true,
    editDefaultValue: '1',
    addDefaultValue: '1',
    dict: { data: dictStore.getUserTypeDict, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '所属平台必填' },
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
    dict: { data: dictStore.getStatusDict, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '状态必填' },
    customRender: ({ record }) => {
      return (
        <a-switch
          checkedValue={1}
          uncheckedValue={0}
          onChange={event => {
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
    formType: 'input',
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
  },
  {
    title: '操作',
    dataIndex: 'operationBeforeExtend',
    width: 200,
    customRender: () => {
      const auth = ['system:dict:clearCache']
      return (
        <a-button
          v-auth={auth}
          type="outline"
          onClick={() => {
            clearCache()
          }}>
          重置密码
        </a-button>
      )
    },
  },
])
const clearCache = () => {
  Message.success('密码重置成功!')
}
</script>
