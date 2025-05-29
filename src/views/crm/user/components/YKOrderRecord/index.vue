<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import type { UserInfoType } from '@/types/users'
import { Message } from '@arco-design/web-vue'
import { useModal } from '@cps/modal'
import { useApi } from '@/api'
import { useDictStore } from '@/store'
import { dateUtil, formatToDateTime } from '@/utils'
import ChangeGradeModal from '@/views/course/basis/components/ChangeGradeModal.vue'
import ChangeEndData from './ChangeEndDataModal.vue'
import ChangeStatusModal from './ChangeStatusModal.vue'
import SignupModal from './SignupModal.vue'
import ViewUsersRenew from './ViewUsersRenewModal.vue'

defineOptions({
  name: 'YKOrderRecord',
})

const props = defineProps<{ userInfo?: UserInfoType }>()
const [registerModal, { openModal }] = useModal()
const [registerRenewModal, { openModal: openViewRenew }] = useModal()
const [registerChangeStatusModal, { openModal: openChangeStatusModal }] = useModal()

const crudRef = ref()

const selecteds = ref([])

const refundLoading = ref(false)
async function onBatchChangeOrderToRefund() {
  if (!selecteds.value?.length) {
    Message.error('至少选择一条数据')
    return
  }
  refundLoading.value = true
  try {
    const params = { ids: selecteds.value }
    await useApi.orders.order.batchChangeOrderToRefund(params)
    Message.success('退费成功！')
    crudRef.value.refresh()
  }
  finally {
    refundLoading.value = false
  }
}
function changeEndDate() {
  if (!selecteds.value?.length) {
    Message.error('至少选择一条数据')
    return
  }
  const params = { ids: selecteds.value }
  openModal(true, params)
}
function onChangeEndDataOk() {
  crudRef.value.refresh()
}
function changeStatus(record) {
  const params = { userInfo: props.userInfo, courseInfo: record }
  openChangeStatusModal(true, params)
}
function onChangeStatusOk() {
  crudRef.value.refresh()
}

const crud = reactive<BasicCrud>({
  offsetHeight: 48,
  pageLayout: 'fixed',
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  rowSelection: {
    showCheckedAll: true,
  },
  api: useApi.orders.order.getList,
  autoRequest: true,
  beforeRequest: (params) => {
    params.user_id = props.userInfo?.id
    // params.noDeleteOrder = true
    params.withRenew = true
    params.withOrderGrade = true
    params.withOrderSubject = true
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.created_at = formatToDateTime(item.created_at)
      item.status = String(item.status)
      item.real_year = Number(item.real_year)
    })
  },
  operationColumn: true,
  operationWidth: 140,
  operationColumnText: '操作',
  isDbClickEdit: false,
})
const dictStore = useDictStore()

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
      return hasRenew
        ? (
            <A-Link
              type="primary"
              onClick={() => {
                openViewRenew(true, { renew: record.users_renew })
              }}
            >
              查看记录
            </A-Link>
          )
        : (<span>无记录</span>)
    },
  },
  {
    title: '报名时间',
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
    title: '支付状态',
    dataIndex: 'pay_states',
    formType: 'select',
    width: 100,
    search: false,
    dict: { data: dictStore.getDict?.CRMOrderStatus, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '状态必填' },
    customRender: ({ record }) => {
      const color = ['orange', 'magenta', 'orange', 'orange', 'orange', 'orange', 'orange', 'green', 'orange', 'red']
      const label = dictStore.getDict?.CRMOrderStatus.getTitle(record.pay_states)
      return (
        <A-Tag color={color[record.pay_states]} bordered>
          {label}
        </A-Tag>
      )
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
    dict: { data: dictStore.getDict?.orderStatus, translation: true, props: { label: 'title', value: 'key' } },
    rules: { required: true, message: '状态必填' },
    customRender: ({ record }) => {
      const color = ['orange', 'green', 'magenta']
      const label = dictStore.getDict?.orderStatus.getTitle(record.status)
      return (
        <A-Tag color={color[record.status]} bordered>
          {label}
        </A-Tag>
      )
    },
  },
  {
    title: '报名年数',
    dataIndex: 'real_year',
    formType: 'input-number',
    search: false,
    width: 120,
  },
  {
    title: '章节权限',
    dataIndex: 'chapter_count_auth',
    formType: 'input-number',
    search: false,
    width: 120,
    customRender: ({ record }) => {
      return record.chapter_count_auth === 0 ? '全部' : `前${record.chapter_count_auth}节`
    },
  },
  {
    title: '购买年级',
    dataIndex: 'remark',
    addDisplay: false,
    editDisplay: false,
    width: 150,
    customRender: ({ record }) => {
      const { order_grade } = record
      if (order_grade && order_grade.length > 0)
        return order_grade.map(item => item.title).join()
      else return '全年级'
    },
  },
  {
    title: '购买科目',
    dataIndex: 'remark',
    addDisplay: false,
    editDisplay: false,
    width: 150,
    customRender: ({ record }) => {
      const { order_subject } = record
      if (order_subject && order_subject.length > 0)
        return order_subject.map(item => item.title).join()
      else return '全科目'
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    addDisplay: false,
    editDisplay: false,
    width: 100,
  },
  {
    title: '支付类型',
    dataIndex: 'pay_type',
    formType: 'select',
    width: 110,
    dict: { data: dictStore.getDict?.payType, translation: true, props: { label: 'title', value: 'key' } },
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '支付金额',
    dataIndex: 'actual_price',
    formType: 'input',
    width: 110,
    search: false,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '报名员工',
    dataIndex: 'created_name',
    formType: 'input',
    width: 110,
    search: false,
    addDisplay: false,
    editDisplay: false,
  },
])
// 修改年级注册
const [registerChangeGradeModal, { openModal: openGradeModal }] = useModal()
function onChangeGrade(record) {
  const courseInfo = { title: record.shop_name, id: record.shop_id }
  openGradeModal(true, {
    ids: [record.id],
    info: courseInfo,
  })
}

const signupModal = useTemplateRef('signupModal')
function onSignup() {
  if (props.userInfo)
    signupModal.value?.openModal(props.userInfo)
}
</script>

<template>
  <div class="min-h-full justify-between px-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" v-model:selected-keys="selecteds" :crud="crud" :columns="columns">
      <template #tableButtons>
        <a-button
          v-auth="['order:changeEndDate']"
          type="outline"
          class="mt-2 w-full lg:mt-0 lg:w-auto"
          @click="changeEndDate()"
        >
          更改有效期
        </a-button>
        <a-popconfirm
          content="确定要批量退费吗?"
          position="bottom"
          @ok="onBatchChangeOrderToRefund"
        >
          <a-button
            v-auth="['order:changeOrder']"
            type="outline"
            status="danger"
            class="mt-2 w-full lg:mt-0 lg:w-auto"
            :loading="refundLoading"
          >
            批量退费
          </a-button>
        </a-popconfirm>
        <a-button
          v-auth="['users:list:signup']"
          type="primary"
          class="mt-2 w-full lg:mt-0 lg:w-auto"
          @click="onSignup()"
        >
          报名
        </a-button>
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-link v-auth="['order:changeOrder']" type="primary" @click="changeStatus(record)">
          异动
        </a-link>
        <a-link v-if="record?.shop_id === 950" v-auth="['order:changeOrder']" type="primary" @click="onChangeGrade(record)">
          修改年级
        </a-link>
      </template>
    </ma-crud>
    <ChangeEndData @register="registerModal" @ok="onChangeEndDataOk" />
    <ViewUsersRenew @register="registerRenewModal" @ok="onChangeStatusOk" />
    <ChangeStatusModal @register="registerChangeStatusModal" @ok="onChangeStatusOk" />
    <ChangeGradeModal @register="registerChangeGradeModal" @success="onChangeStatusOk" />
    <SignupModal ref="signupModal" />
  </div>
</template>

<style scoped></style>
