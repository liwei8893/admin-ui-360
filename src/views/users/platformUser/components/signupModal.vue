<template>
  <BasicModal title="报名课程" v-bind="$attrs" @ok="handleOk" @register="registerModal">
    <template #title>
      <div class="flex items-center space-x-4">
        <span>名称:{{ userInfo?.user_name }}</span>
        <span>电话:{{ userInfo?.mobile }}</span>
        <span>平台:{{ userInfo?.platform }}</span>
      </div>
    </template>
    <ma-crud ref="crudRef" v-model:selected-keys="selected" :columns="columns" :crud="crud">
      <template #day="{ record }">
        <a-radio-group v-model="record.day" disabled>
          <a-radio :value="365" class="w-[40px]">
            一年
          </a-radio>
          <a-radio :value="731" class="w-[40px]">
            二年
          </a-radio>
          <a-radio :value="1095" class="w-[40px]">
            三年
          </a-radio>
          <span class="ml-2">{{ record.day }}天</span>
        </a-radio-group>
      </template>
    </ma-crud>
  </BasicModal>
</template>

<script lang="tsx" setup>
import { Message } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { SignupCrud } from '@/views/users/list/components/modal/data'
import { useApi } from '@/api'
import { BasicModal, useModalInner } from '@/components/modal'
import { cloneDeep, isMobile } from '@/utils'

const emit = defineEmits(['success', 'register'])
const crudRef = ref()
const crud = reactive<BasicCrud>({ ...SignupCrud })
crud.beforeRequest = (params) => {
  params.orderBy = ['sort', 'id']
  params.orderType = ['desc', 'desc']
  params.withCourse = true
  params.withGrade = true
  params.select = 'id,day,price,sort,title,remark,real_year'
  params.pageSize = 20
  params.type = 2
}

const columns = reactive<BasicColumn[]>([{
  title: '标题',
  dataIndex: 'title',
  formType: 'input',
  search: true,
  width: 180,
  fixed: isMobile ? undefined : 'left',
},
{
  title: '关联课程',
  dataIndex: 'course_ids',
  formType: 'SelectCourse',
  width: 220,
  customRender: ({ record }) => {
    const tagData = record?.course_signup?.map(item => item.title) ?? []
    return tagData.join()
  },
},
{
  title: '价格',
  dataIndex: 'price',
  search: false,
  width: 110,
},
{
  title: '有效期',
  dataIndex: 'day',
  search: false,
  width: 320,
},
{
  title: '报名年数',
  dataIndex: 'real_year',
  search: false,
  width: 120,
},
])

const userInfo = ref()
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner(async (data) => {
  // setModalProps({ width: isMobile ? '100%' : '80%' })
  setModalProps({ fullscreen: true })
  userInfo.value = { ...data?.record }
  crudRef.value.requestData()
})

const selected = ref([])

async function handleOk() {
  try {
    changeOkLoading(true)
    const tableData = cloneDeep(crudRef.value.getTableData()).filter(item => selected.value.includes(item.id as never))
    if (!tableData.length) {
      Message.error('请勾选报名课程')
      return
    }

    const params = tableData.map((item) => {
      item.course_signup = item.course_signup.map(signup => signup.id)
      item.userId = userInfo.value?.id
      return item
    })

    const res = await useApi.orders.signup.adminSave(params)
    res.success && Message.success(res.message)
    crudRef.value.tableRef.selectAll(false)
    closeModal()
    emit('success')
  }
  finally {
    changeOkLoading(false)
  }
}
</script>

<script lang="tsx">
export default { name: 'SignupModal' }
</script>

<style scoped></style>
