<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="购买记录" @ok="handleOk">
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"></ma-crud>
  </BasicModal>
</template>

<script lang="ts">
export default {
  name: 'BuyRecordModal',
}
</script>

<script lang="ts" setup>
import { useModalInner } from '@cps/modal'
import { reactive, ref } from 'vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'

const crudRef = ref()
const crud = reactive<BasicCrud>({
  autoRequest: false,
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.orders.order.getBuyRecordList,
  isDbClickEdit: false,
  export: { show: true, url: 'order/list/export', auth: ['order:list:export'] },
})
const columns = reactive<BasicColumn[]>([
  {
    title: '姓名',
    dataIndex: 'users.user_name',
    formType: 'input',
    search: true,
  },
  {
    title: '档案编号',
    dataIndex: 'users.old_platform',
    formType: 'input',
    search: true,
  },
  {
    title: '手机号',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '手机号',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '购买日期',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '有效期至',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '购买年级',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '购买科目',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '支付金额',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '购买时长',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
  {
    title: '备注',
    dataIndex: 'users.mobile',
    formType: 'input',
    search: true,
  },
])
const emit = defineEmits(['success', 'register'])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async data => {
  setModalProps({ fullscreen: true })
  const { record } = data
  crud.requestParams = {
    shop_id: record.id,
    page: 1,
    pageSize: 10,
  }
  crudRef.value.requestData()
})

const handleOk = async () => {
  closeModal()
}
</script>

<style scoped></style>
