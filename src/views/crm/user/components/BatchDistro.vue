<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import { useApi } from '@/api'
import dept from '@/api/system/dept.ts'
import user from '@/api/system/user'

const emit = defineEmits<{
  (e: 'ok'): void
}>()
const showModal = ref(false)
const depts = ref<any[]>([])
const crudRef = useTemplateRef('crudRef')
const userIds = ref<number[]>([])
const selected = ref<number[]>([])
const crud = reactive<BasicCrud>({
  beforeRequest: (params) => {
    params.showDept = true
  },
  api: useApi.crm.user.systemUserIndex,
  showIndex: false,
  searchLabelWidth: '75px',
  pageLayout: 'normal',
  rowSelection: { showCheckedAll: false, type: 'radio' },
  operationColumn: false,
  operationWidth: 200,
  viewLayoutSetting: { layout: 'customer', width: 800 },
  isDbClickEdit: false,
})
const columns = reactive<BasicColumn[]>([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: true },
  {
    title: '头像',
    dataIndex: 'avatar',
    width: 75,
    formType: 'upload',
    type: 'image',
    rounded: true,
    span: 24,
    labelWidth: '86px',
  },
  {
    title: '账户',
    dataIndex: 'username',
    width: 130,
    search: true,
    editDisabled: true,
    rules: [{ required: true, message: '账户必填' }],
    span: 12,
  },
  {
    title: '所属部门',
    dataIndex: 'dept_ids',
    hide: false,
    formType: 'tree-select',
    autocomplete: 'off',
    span: 12,
    multiple: true,
    treeCheckable: true,
    treeCheckStrictly: true,
    dict: { url: 'system/dept/tree' },
    rules: [{ required: true, message: '所属部门必选' }],
    editDefaultValue: async (record) => {
      const response = await user.read(record.id)
      const ids = response.data.deptList.map(item => item.id)
      return ids
    },
    customRender: ({ record }) => {
      return record?.depts?.map(item => item.name)?.join()
    },
  },
  { title: '昵称', dataIndex: 'nickname', width: 120, span: 12 },
  {
    title: '手机',
    dataIndex: 'phone',
    width: 150,
    search: true,
    span: 12,
    addRules: [{ match: /^1[3-9|]\d{9}$/, message: '请输入正确的手机号码' }],
  },
  {
    title: '岗位',
    dataIndex: 'post_ids',
    width: 120,
    span: 12,
    formType: 'select',
    multiple: true,
    dict: { url: 'system/post/list', props: { label: 'name', value: 'id' } },
    hide: true,
    editDefaultValue: async (record) => {
      const response = await user.read(record.id)
      const ids = response.data.postList.map(item => item.id)
      return ids
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    search: true,
    formType: 'radio',
    dict: { name: 'data_status', props: { label: 'title', value: 'key' } },
    addDefaultValue: '1',
    labelWidth: '86px',
    customRender: ({ record }) => {
      const color = record.status === 1 ? 'arcoblue' : 'red'
      const label = record.status === 1 ? '正常' : '停用'
      return (
        <A-Tag color={color} bordered>
          {label}
        </A-Tag>
      )
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    width: 180,
    hide: true,
    formType: 'textarea',
    labelWidth: '86px',
  },
])
function switchDept(id) {
  crud.requestParams = id[0] === 'all' ? { s: undefined } : { dept_id: id[0] }
  crudRef.value?.requestData()
}

function open(data: Recordable) {
  userIds.value = data.ids || []
  showModal.value = true
}

async function handleOk(done: (closed: boolean) => void) {
  if (!selected.value.length) {
    Message.info('请选择要分配人员')
    return false
  }
  try {
    await useApi.crm.user.batchDistro({
      adminId: selected.value[0],
      userIds: userIds.value,
    })
    Message.success('分配成功')
    emit('ok')
    done(true)
  }
  catch {
    done(false)
  }
}

function handleClose() {
  selected.value = []
}
onMounted(async () => {
  const res: { data: any[] } = await dept.tree()
  depts.value = res.data
  depts.value.unshift({ label: '所有部门', value: 'all' })
})
defineExpose({
  open,
})
</script>

<template>
  <a-modal v-model:visible="showModal" width="80%" title="批量分配" :on-before-ok="handleOk" @close="handleClose">
    <div class="ma-content-block justify-between p-4 lg:flex">
      <div class="h-full w-full p-2 shadow lg:w-2/12">
        <ma-tree-slider
          v-model="depts"
          search-placeholder="搜索部门"
          :field-names="{ title: 'label', key: 'value' }"
          :selected-keys="['all']"
          @click="switchDept"
        />
      </div>

      <div class="mt-5 w-full lg:ml-4 lg:mt-0 lg:w-10/12">
        <!-- CRUD 组件 -->
        <ma-crud ref="crudRef" v-model:selected-keys="selected" :crud="crud" :columns="columns">
          <!-- 头像列 -->
          <template #avatar="{ record }">
            <a-avatar>
              <img :src="record.avatar || '/avatar.jpg'" style="object-fit: cover">
            </a-avatar>
          </template>
        </ma-crud>
      </div>
    </div>
  </a-modal>
</template>

<style scoped>

</style>
