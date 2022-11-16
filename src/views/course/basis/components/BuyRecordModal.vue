<template>
  <BasicModal v-bind="$attrs" title="购买记录" @register="registerModal" @ok="handleOk">
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </BasicModal>
</template>

<script lang="tsx" setup>
import { useModalInner } from '@cps/modal'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import BasicModal from '@cps/modal/src/BasicModal.vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
const emit = defineEmits(['success', 'register'])

const crudRef = ref()
const crud = reactive<BasicCrud>({
  autoRequest: false,
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.course.history.getHistoryList,
  beforeRequest: (params) => {
    params.orderBy = ['created_at']
    params.orderType = ['desc']
  },
  isDbClickEdit: false,
  export: { show: true, url: 'course/history/export', auth: ['course:history:export'] },
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: '用户名称',
    dataIndex: 'users_user_name',
    formType: 'input',
    width: 130,
    search: false,
    customRender: ({ record }) => {
      return <span>{record?.users?.user_name ?? ''}</span>
    },
  },
  {
    title: '平台编号',
    dataIndex: 'users_old_platform',
    formType: 'input',
    width: 160,
    search: false,
    customRender: ({ record }) => {
      return <span>{record?.users?.old_platform ?? ''}</span>
    },
  },
  {
    title: '手机号',
    dataIndex: 'users_mobile',
    formType: 'input',
    width: 160,
    search: true,
    customRender: ({ record }) => {
      return <span>{record?.users?.mobile ?? ''}</span>
    },
  },
  {
    title: '用户平台',
    dataIndex: 'users_platform',
    formType: 'select',
    dict: { data: dictStore.getPlatformDict, translation: true, props: { label: 'title', value: 'key' } },
    width: 100,
    search: true,
    customRender: ({ record }) => {
      const platform = record?.users?.platform
      return <span>{dictStore.getPlatformDict.find(item => item.key === platform)?.title ?? ''}</span>
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'range',
    hide: false,
    search: true,
    width: 180,
  },
  {
    title: '到期时间',
    dataIndex: 'course_end_time',
    formType: 'range',
    search: true,
    width: 180,
  },
  {
    title: '购买年级',
    dataIndex: 'order_grade',
    formType: 'input',
    width: 100,
    customRender: ({ record }) => {
      return <span>{record?.order_grade?.map(item => item.title)?.join() ?? ''}</span>
    },
  },
  {
    title: '购买科目',
    dataIndex: 'order_subject',
    formType: 'input',
    width: 100,
    customRender: ({ record }) => {
      return <span>{record?.order_subject?.map(item => item.title)?.join() ?? ''}</span>
    },
  },
  {
    title: '实际付款金额',
    dataIndex: 'actual_price',
    formType: 'input',
    search: false,
    width: 120,
  },
  {
    title: '有效期(天)',
    dataIndex: 'indate',
    formType: 'input',
    search: false,
    width: 100,
  },
  {
    title: '备注',
    dataIndex: 'users_remark',
    formType: 'input',
    search: false,
    width: 200,
    customRender: ({ record }) => {
      return <span>{record?.users?.remark ?? ''}</span>
    },
  },
])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  const { record } = data
  setModalProps({ fullscreen: true, title: `${record.title}-购买记录` ?? '购买记录' })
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

<script lang="tsx">
export default { name: 'BuyRecordModal' }
</script>

<style scoped></style>
