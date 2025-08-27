<script setup lang="ts">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import type { DictModel } from '@/store/modules/dict'
import { Message, Modal } from '@arco-design/web-vue'
import commonApi from '@/api/common'
import dept from '@/api/system/dept'
import user from '@/api/system/user'

const depts = ref<any[]>([])
const homePageList = ref<DictModel[]>([])
const crudRef = ref()

const setHomeVisible = ref(false)
const userid = ref()
const homePage = ref<string>('')

onMounted(async () => {
  const res: { data: any[] } = await dept.tree()
  depts.value = res.data
  depts.value.unshift({ label: '所有部门', value: 'all' })

  const dashboard = await commonApi.getDict('dashboard')
  homePageList.value = dashboard.data
})

const isRecovery = computed(() => (crudRef.value ? crudRef.value.isRecovery : false))

function switchDept(id) {
  crud.requestParams = id[0] === 'all' ? { s: undefined } : { dept_id: id[0] }
  crudRef.value.requestData()
}

async function changeStatus(status, id) {
  const response = await user.changeStatus({ id, status })
  if (response.success)
    Message.success(response.message)
}

function updateCache(id) {
  user.clearCache(id).then((res) => {
    if (res.success)
      Message.success(res.message)
  })
}

function resetPassword(id) {
  user.initUserPassword({ id }).then(res => res.success && Message.success(res.message))
}

function saveHomePage(done) {
  user.setHomePage({ id: userid.value, dashboard: homePage.value }).then((res) => {
    res.success && Message.success(res.message)
  })
  done(true)
}

function selectOperation(value, id, record: Record<string, any> = {}) {
  if (value === 'resetPassword') {
    Modal.info({
      title: '提示',
      content: '确定将该用户密码重置为 hxt365 吗？',
      simple: false,
      onBeforeOk: (done) => {
        resetPassword(id)
        done(true)
      },
    })
    return
  }

  if (value === 'updateCache') {
    updateCache(id)
    return
  }

  if (value === 'setHomePage') {
    setHomeVisible.value = true
    userid.value = id
    homePage.value = record.dashboard || ''
  }
}

const crud = reactive<BasicCrud>({
  beforeRequest: (params) => {
    params.showDept = true
    params.withRole = true
  },
  api: user.getPageList,
  recycleApi: user.getRecyclePageList,
  showIndex: false,
  searchLabelWidth: '75px',
  pageLayout: 'fixed',
  rowSelection: { showCheckedAll: true },
  operationColumn: true,
  operationWidth: 200,
  add: { show: true, api: user.save, auth: ['system:user:save'] },
  edit: { show: true, api: user.update, auth: ['system:user:update'] },
  delete: {
    show: true,
    api: user.deletes,
    auth: ['system:user:delete'],
    realApi: user.realDeletes,
    realAuth: ['system:user:realDeletes'],
  },
  recovery: { show: true, api: user.recoverys, auth: ['system:user:recovery'] },
  import: { show: true, url: 'system/user/import', templateUrl: 'system/user/downloadTemplate', auth: ['system:user:import'] },
  export: { show: true, url: 'system/user/export', auth: ['system:user:export'] },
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
  {
    title: '密码',
    dataIndex: 'password',
    hide: true,
    autocomplete: 'off',
    addDefaultValue: 'hxt365',
    editDefaultValue: '',
    editDisabled: true,
    formType: 'input',
    span: 12,
    addRules: [{ required: true, message: '密码必填' }],
  },
  { title: '昵称', dataIndex: 'nickname', width: 120, span: 12 },
  {
    title: '角色',
    dataIndex: 'role_ids',
    width: 120,
    span: 12,
    formType: 'select',
    multiple: true,
    dict: { url: 'system/role/list', props: { label: 'name', value: 'id' } },
    hide: false,
    rules: [{ required: true, message: '角色必选' }],
    editDefaultValue: async (record) => {
      const response = await user.read(record.id)
      return response.data.roleList.map(item => item.id)
    },
    customRender: ({ record }) => {
      return record.roles?.length ? record.roles.map(item => item.name).join() : ''
    },
  },
  {
    title: '手机',
    dataIndex: 'phone',
    width: 150,
    search: true,
    span: 12,
    addRules: [{ match: /^1[3-9|]\d{9}$/, message: '请输入正确的手机号码' }],
  },
  {
    title: '默认首页',
    dataIndex: 'dashboard',
    formType: 'select',
    width: 150,
    search: false,
    addDisplay: false,
    editDisplay: false,
    dict: { name: 'dashboard', props: { label: 'title', value: 'key' }, translation: true },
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
    title: '邮箱',
    dataIndex: 'email',
    width: 200,
    search: true,
    span: 12,
    addRules: [{ type: 'email', message: '请输入正确的邮箱' }],
    hide: true,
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
    span: 12,
  },
  {
    title: '分机号',
    dataIndex: 'call_number',
    width: 100,
    search: true,
    formType: 'input',
    labelWidth: '86px',
    span: 12,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    width: 180,
    hide: true,
    formType: 'textarea',
    labelWidth: '86px',
  },
  {
    title: '注册时间',
    dataIndex: 'created_at',
    width: 180,
    addDisplay: false,
    editDisplay: false,
    search: true,
    formType: 'range',
  },
])
</script>

<script lang="ts">
export default { name: 'system:user' }
</script>

<template>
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
      <ma-crud ref="crudRef" :crud="crud" :columns="columns">
        <!-- 状态列 -->
        <template #status="{ record }">
          <a-switch
            :checked-value="1"
            :unchecked-value="0"
            :default-checked="record.status === 1"
            @change="changeStatus($event, record.id)"
          />
        </template>
        <!-- 头像列 -->
        <template #avatar="{ record }">
          <a-avatar>
            <img :src="record.avatar || '/avatar.jpg'" style="object-fit: cover">
          </a-avatar>
        </template>
        <!-- 操作列 -->
        <template #operationCell="{ record }">
          <div v-if="record.id === 1">
            <a-link @click="updateCache(record.id)">
              <icon-refresh /> 更新缓存
            </a-link>
          </div>
        </template>
        <!-- 操作列扩展 -->
        <template #operationAfterExtend="{ record }">
          <a-dropdown v-if="record.id !== 1 && !isRecovery" trigger="hover" @select="selectOperation($event, record.id, record)">
            <a-link><icon-double-right /> 更多</a-link>
            <template #content>
              <a-doption v-auth="['system:user:cache']" value="updateCache">
                更新缓存
              </a-doption>
              <a-doption v-auth="['system:user:homePage']" value="setHomePage">
                设置首页
              </a-doption>
              <a-doption v-auth="['system:user:initUserPassword']" value="resetPassword">
                重置密码
              </a-doption>
            </template>
          </a-dropdown>
        </template>
      </ma-crud>
    </div>

    <a-modal v-model:visible="setHomeVisible" @before-ok="saveHomePage">
      <template #title>
        设置用户后台首页
      </template>
      <a-form-item label="用户首页">
        <a-select v-model="homePage" placeholder="请选择用户首页">
          <a-option v-for="(item, index) in homePageList" :key="index" :value="item.key">
            {{ item.title }}
          </a-option>
        </a-select>
      </a-form-item>
    </a-modal>
  </div>
</template>

<style scoped></style>
