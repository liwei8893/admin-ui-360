<template>
  <div class="lg:flex justify-between px-4 min-h-full">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"> </ma-crud>
  </div>
</template>

<script lang="tsx">
export default {
  name: 'OrderRecord',
}
</script>

<script lang="tsx" setup>
import { reactive } from 'vue'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { Message } from '@arco-design/web-vue'

const props = defineProps({ userInfo: { type: Object } })
const crud = reactive<BasicCrud>({
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.orders.order.getList,
  beforeRequest: params => {
    params.user_id = props.userInfo?.id
  },
  add: {
    show: true,
    api: useApi.orders.order.save,
    auth: ['users:list:save'],
  },
  edit: {
    show: true,
    api: useApi.orders.order.update,
    auth: ['users:list:update'],
  },
  import: {
    show: true,
    url: 'users/list/import',
    templateUrl: 'users/list/downloadTemplate',
    auth: ['users:list:import'],
  },
  export: { show: true, url: 'users/list/export', auth: ['users:list:export'] },
})
const dictStore = useDictStore()
// 切换状态
const switchStatus = async (status, record) => {
  const res = await useApi.orders.order.changeStatus({ id: record.id, status, statusName: 'status' })
  res.success && Message.success(res.message)
}
const columns = reactive<BasicColumn[]>([
  {
    title: '课程名称',
    dataIndex: 'shop_name',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '下单时间',
    dataIndex: 'created_at',
    formType: 'range',
    search: true,
    width: 180,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '有效期至',
    dataIndex: 'course_end_time',
    formType: 'range',
    search: true,
    width: 180,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    addDisplay: false,
    editDisplay: false,
    width: 180,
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
        <A-Switch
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
])
</script>

<style scoped></style>
