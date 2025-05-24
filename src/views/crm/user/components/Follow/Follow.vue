<script lang="tsx" setup>
import type { CallRecord } from '@/api/crm/callRecord.ts'
import type { UserInfoType } from '@/types/users.ts'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { formatToDateTime } from '@/utils'
import FollowEdit from '@/views/crm/user/components/Follow/FollowEdit.vue'

const userInfo = inject <Ref<UserInfoType>>('userInfo')
const crudRef = useTemplateRef('crudRef')
const selected = ref<number[]>([])
const editRef = useTemplateRef('editRef')

const crud = reactive<BasicCrud>({
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: useApi.crm.callRecord.getList,
  isDbClickEdit: false,
  rowSelection: false,
  beforeRequest: (params) => {
    params.orderBy = ['id']
    params.orderType = ['desc']
    params.callee = userInfo?.value?.mobile
  },
  afterRequest: () => {
  },
  operationColumn: false,
  operationWidth: 120,
})

const columns = reactive<BasicColumn[]>([
  // {
  //   title: 'ID',
  //   dataIndex: 'id',
  //   formType: 'input',
  //   width: 80,
  // },
  {
    title: '跟进日期',
    dataIndex: 'api_date',
    formType: 'input',
    width: 180,
    customRender: ({ record }) => {
      return formatToDateTime(record.api_date)
    },
  },
  {
    title: '跟进类型',
    dataIndex: 'followup_type',
    formType: 'select',
    width: 100,
    customRender: ({ record }) => {
      const typeMap = {
        1: '日常维护',
        2: '产品问题',
        3: '其他',
      }
      return typeMap[record.followup_type]
    },
  },
  {
    title: '跟进内容',
    dataIndex: 'followup_content',
    formType: 'input',
    width: 150,
  },
  {
    title: '下次跟进日期',
    dataIndex: 'next_followup_date',
    width: 180,
  },
  {
    title: '沟通语音',
    dataIndex: 'record_url',
    width: 300,
    customRender: ({ record }) => {
      return (
        <audio ref="audioRef" src={record.record_url} controls></audio>
      )
    },
  },
  {
    title: '呼叫状态',
    dataIndex: 'status',
    width: 100,
    formType: 'select',
    dict: { data: [{ title: '成功', key: 1 }, { title: '失败', key: 0 }, { title: '呼叫中', key: 2 }], props: { label: 'title', value: 'key' }, translation: true },
  },
  {
    title: '通话时长(秒)',
    dataIndex: 'duration',
    width: 110,
  },
])

async function call(mobile: string) {
  if (!userInfo?.value?.id) {
    Message.warning('未获取到用户ID,请刷新页面之后重试!')
    return
  }
  const { data } = await useApi.crm.callRecord.call({ callee: mobile, user_id: userInfo.value.id })
  refresh()
  editRef.value?.open(data)
}

function handleSearchReset() {
  selected.value = []
}

function refresh() {
  crudRef.value?.refresh()
}
function handleEdit(record: CallRecord) {
  editRef.value?.open(record)
}

defineExpose({
  call,
})
</script>

<template>
  <div class="p-4">
    <ma-crud
      ref="crudRef"
      v-model:selected-keys="selected"
      :columns="columns"
      :crud="crud"
      @search-reset="handleSearchReset"
    >
      <!-- <template #operationBeforeExtend="{ record }">
        <a-button type="text" @click="handleEdit(record)">
          编辑
        </a-button>
      </template> -->
    </ma-crud>
    <FollowEdit ref="editRef" @success="refresh" />
  </div>
</template>
