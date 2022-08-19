<template>
  <div class="lg:flex justify-between px-4 min-h-full">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef">
      <template #tableButtons>
        <a-button
          v-auth="['order:list:update']"
          type="outline"
          class="w-full lg:w-auto mt-2 lg:mt-0"
          @click="changeEndDate"
          >更改有效期</a-button
        >
        <a-button
          v-auth="['order:list:update']"
          type="outline"
          class="w-full lg:w-auto mt-2 lg:mt-0"
          @click="changeStatus"
          >更改状态</a-button
        >
      </template>
    </ma-crud>
    <ChangeEndData @register="registerModal" @ok="onChangeEndDataOk" />
    <ViewUsersRenew @register="registerRenewModal" />
  </div>
</template>

<script lang="tsx">
export default {
  name: 'OrderRecord',
}
</script>

<script lang="tsx" setup>
import { reactive, ref, toRaw } from 'vue'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { Message } from '@arco-design/web-vue'
import ChangeEndData from './ChangeEndData.vue'
import ViewUsersRenew from './ViewUsersRenew.vue'
import { useModal } from '@cps/modal'
import { dateUtil } from '@/utils'

const [registerModal, { openModal }] = useModal()
const [registerRenewModal, { openModal: openViewRenew }] = useModal()
const props = defineProps({ userInfo: { type: Object } })
const crudRef = ref()

const changeEndDate = () => {
  if (!crudRef.value?.selecteds?.length) {
    Message.error('至少选择一条数据')
    return
  }
  const params = { ids: toRaw(crudRef.value.selecteds) }
  openModal(true, params)
}
const onChangeEndDataOk = () => {
  console.log('ok')
  crudRef.value.refresh()
}
const changeStatus = () => {
  if (!crudRef.value?.selecteds?.length) {
    Message.error('至少选择一条数据')
    return
  }
  const params = { ids: crudRef.value.selecteds }
  console.log(params)
}

const crud = reactive<BasicCrud>({
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  rowSelection: {
    showCheckedAll: true,
  },
  api: useApi.orders.order.getList,
  beforeRequest: params => {
    params.user_id = props.userInfo?.id
    params.noDeleteOrder = true
    params.withRenew = true
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  add: {
    show: true,
    api: useApi.orders.order.save,
    auth: ['users:list:save'],
  },
  isDbClickEdit: false,
  // edit: {
  //   show: true,
  //   api: useApi.orders.order.update,
  //   auth: ['users:list:update'],
  // },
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
    width: 220,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '变更记录',
    dataIndex: 'users_renew',
    width: 100,
    addDisplay: false,
    editDisplay: false,
    customRender: ({ record }) => {
      const hasRenew = !!record?.users_renew?.length
      return hasRenew ? (
        <A-Link
          type="primary"
          onClick={() => {
            openViewRenew(true, { renew: record.users_renew })
          }}>
          查看记录
        </A-Link>
      ) : (
        '无记录'
      )
    },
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
    customRender: ({ record }) => {
      const color = dateUtil().isBefore(dateUtil(record.course_end_time)) ? '' : 'red'
      return <span style={{ color }}>{record.course_end_time}</span>
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    width: 100,
    search: true,
    editDefaultValue: '1',
    addDefaultValue: '1',
    dict: { data: dictStore.getOrderStatusDict, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '状态必填' },
    customRender: ({ record }) => {
      const color = ['orange', 'green', 'magenta']
      const label = dictStore.getOrderStatusDict.find(item => item.key === record.status)?.title
      return (
        <A-Tag color={color[record.status]} bordered>
          {label}
        </A-Tag>
      )
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '支付类型',
    dataIndex: 'pay_type',
    formType: 'select',
    dict: { data: dictStore.getPayTypeDict, translation: true, props: { label: 'title', value: 'key' } },
    addDisplay: false,
    editDisplay: false,
  },
])
</script>

<style scoped></style>
