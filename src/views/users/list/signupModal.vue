<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="报名课程" @ok="handleOk">
    <template #title>
      <div class="flex items-center space-x-4">
        <span>名称:{{ userInfo.user_name }}</span>
        <span>电话:{{ userInfo.mobile }}</span>
        <span>平台:{{ userInfo.platform }}</span>
      </div>
    </template>
    <ma-crud :crud="crud" :columns="columns" ref="crudRef">
      <template #day="{ record }">
        <a-radio-group v-model="record.day">
          <a-radio :value="185" class="w-[40px]">半年</a-radio>
          <a-radio :value="365" class="w-[40px]">一年</a-radio>
          <a-radio :value="730" class="w-[40px]">二年</a-radio>
        </a-radio-group>
        <a-input-number v-model="record.day" hide-button class="w-[90px]" placeholder="天数" />
      </template>
    </ma-crud>
  </BasicModal>
</template>

<script lang="tsx">
export default {
  name: 'signupModal',
}
</script>

<script lang="tsx" setup>
import { BasicModal, useModalInner } from '@/components/modal'
import { reactive, ref } from 'vue'
import { isMobile } from '@/utils'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import tool from '@/utils/tool'
import { useDictStore } from '@/store'

const crudRef = ref()
const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: false,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.basis.getList,
  autoRequest: false,
  beforeRequest: params => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.is_signup = 1
    params.select = 'id,title,price'
  },
  isDbClickEdit: false,
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: '标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 180,
  },
  {
    title: '价格',
    dataIndex: 'price',
    search: false,
    width: 110,
    customRender: ({ record }) => {
      return <A-Input-Number hide-button v-model={record.price}></A-Input-Number>
    },
  },
  {
    title: '有效期',
    dataIndex: 'day',
    search: false,
    width: 320,
  },
  {
    title: '购买科目',
    dataIndex: 'subject',
    formType: 'select',
    search: false,
    width: 110,
  },
])

const userInfo = ref({})
const emit = defineEmits(['success', 'register'])
const [registerModal, { setModalProps, closeModal }] = useModalInner(async data => {
  setModalProps({ width: isMobile ? '100%' : '80%' })
  userInfo.value = { ...data?.record }
  crudRef.value.requestData()
})
async function handleOk() {
  const tableData = crudRef.value.getTableData()
  console.log(tableData)
  // closeModal()
  // emit('success')
}
</script>

<style scoped></style>
