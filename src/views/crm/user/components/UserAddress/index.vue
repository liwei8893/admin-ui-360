<script setup lang="tsx">
import type { UserInfoType } from '@/types/users.ts'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import MaCrud from '@cps/ma-crud/index.vue'

defineOptions({ name: 'UserAddress' })
const { userInfo } = defineProps<{ userInfo: UserInfoType }>()
const { crmUserAddress } = useApi.crm
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 1000,
    labelWidth: '160px',
  },
  beforeRequest: (params) => {
    params.user_id = userInfo.id
  },
  beforeAdd(form) {
    form.user_id = userInfo.id
    form.province = form.address.province
    form.city = form.address.city
    form.area = form.address.area
  },
  beforeEdit(form) {
    form.province = form.address.province
    form.city = form.address.city
    form.area = form.address.area
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.address = { province: item.province, city: item.city, area: item.area }
    })
  },
  api: crmUserAddress.getList,
  add: {
    show: true,
    api: crmUserAddress.save,
    auth: ['crm:userAddress:save'],
  },
  edit: {
    show: true,
    api: crmUserAddress.update,
    auth: ['crm:userAddress:update'],
  },
  delete: {
    show: true,
    api: crmUserAddress.deletes,
    auth: ['crm:userAddress:delete'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '地址记录 ID，自增主键',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入地址记录 ID，自增主键',
    },
  },
  {
    title: '用户 ID，关联用户表',
    dataIndex: 'user_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入用户 ID，关联用户表',
    },
  },
  {
    title: '收货人姓名',
    dataIndex: 'consignee',
    formType: 'input',
    search: false,
    rules: {
      required: true,
      message: '请输入收货人姓名',
    },
  },
  {
    title: '收货人联系电话',
    dataIndex: 'phone',
    formType: 'input',
    search: false,
    rules: {
      required: true,
      message: '请输入收货人联系电话',
    },
  },
  {
    title: '省市区',
    dataIndex: 'address',
    formType: 'city-linkage',
    search: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入地址',
    },
    mode: 'name',
  },
  {
    title: '省份',
    dataIndex: 'province',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '城市',
    dataIndex: 'city',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '区县',
    dataIndex: 'area',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '详细地址',
    dataIndex: 'detail_address',
    formType: 'textarea',
    search: false,
    rules: {
      required: true,
      message: '请输入详细地址',
    },
  },
  {
    title: '邮政编码',
    dataIndex: 'postal_code',
    formType: 'input',
    search: false,
  },
  {
    title: '默认地址',
    dataIndex: 'is_default',
    formType: 'select',
    search: false,
    multiple: false,
    dict: {
      data: [
        {
          label: '默认',
          value: 1,
        },
        {
          label: '否',
          value: 0,
        },
      ],
      translation: true,
    },
    addDefaultValue: 0,
  },
  {
    title: '地址创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  {
    title: '地址更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
  {
    title: '删除时间',
    dataIndex: 'deleted_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
])
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
