<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import { useModal, useModalInner } from '@cps/modal'
import BasicModal from '@cps/modal/src/BasicModal.vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { formatToDateTime } from '@/utils'
import ChangeGradeModal from '@/views/course/basis/components/ChangeGradeModal.vue'

const emit = defineEmits(['success', 'register'])

const selected = ref<number[]>([])
const crudRef = ref()
const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
    type: 'checkbox',
  },
  autoRequest: false,
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.course.history.getHistoryList,
  beforeSearch: (params) => {
    if (params?.users_mobile)
      params.users_mobile = params.users_mobile.split(' ')
  },
  beforeRequest: (params) => {
    params.orderBy = ['created_at']
    params.orderType = ['desc']
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.created_at = formatToDateTime(item.created_at)
    })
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
    title: '年级',
    dataIndex: 'users.grade_id',
    formType: 'select',
    dict: { data: dictStore.getDict?.grade, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 80,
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
    search: false,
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

const courseInfo = ref()
const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
  const { record } = data
  courseInfo.value = record
  setModalProps({ fullscreen: true, title: record.title ? `${record.title}-购买记录` : '购买记录' })
  crud.requestParams = {
    shop_id: record.id,
    page: 1,
    pageSize: 10,
  }
  crudRef.value.requestData()
})

async function handleOk() {
  closeModal()
}
// 注册
const [registerChangeGradeModal, { openModal: openGradeModal }] = useModal()
function onChangeGrade() {
  if (!selected.value.length) {
    Message.info('请先选择用户')
    return
  }
  openGradeModal(true, {
    ids: selected,
    info: courseInfo,
  })
}
function onChangeGradeSuccess() {
  crudRef.value.refresh()
}
</script>

<script lang="tsx">
export default { name: 'BuyRecordModal' }
</script>

<template>
  <BasicModal v-bind="$attrs" title="购买记录" @register="registerModal" @ok="handleOk">
    <ma-crud ref="crudRef" v-model:selected-keys="selected" :crud="crud" :columns="columns">
      <template #tableAfterButtons>
        <a-button v-auth="['course:history:batchChangeGrade']" type="primary" class="mt-2 w-full lg:mt-0 lg:w-auto" @click="onChangeGrade">
          更换购买年级
        </a-button>
      </template>
    </ma-crud>
    <ChangeGradeModal @register="registerChangeGradeModal" @success="onChangeGradeSuccess" />
  </BasicModal>
</template>

<style scoped></style>
