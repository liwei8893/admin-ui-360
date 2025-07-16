<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup>
import { Message } from '@arco-design/web-vue'
import { computed, reactive, ref } from 'vue'
import role from '@/api/system/role'
import DataPermission from './components/dataPermission.vue'
import MenuPermission from './components/menuPermission.vue'

const crudRef = ref()
const mpRef = ref()
const dpRef = ref()
const ScopeList = [
  { value: 1, label: '全部数据权限' },
  { value: 2, label: '自定义数据权限' },
  { value: 3, label: '本部门数据权限' },
  { value: 4, label: '本部门及以下数据权限' },
  { value: 5, label: '本人数据权限' },
]

const isRecovery = computed(() => crudRef.value ? crudRef.value.isRecovery : false)

function openMenuList(record) {
  mpRef.value.open(record)
}

function openDataScopeList(record) {
  dpRef.value.open(record)
}

async function changeStatus(status, record) {
  if (record.code === 'superAdmin') {
    Message.info('超级管理员角色不能禁用')
    return
  }
  const response = await role.changeStatus({ id: record.id, status })
  if (response.success)
    Message.success(response.message)
}

async function changeSort(value, id) {
  if (id === 1) {
    Message.info('超级管理员不能修改')
    return
  }
  const response = await role.numberOperation({ id, numberName: 'sort', numberValue: value })
  if (response.success)
    Message.success(response.message)
}

const crud = reactive({
  api: role.getPageList,
  recycleApi: role.getRecyclePageList,
  showIndex: false,
  searchLabelWidth: '75px',
  pageLayout: 'fixed',
  rowSelection: { showCheckedAll: true },
  operationColumn: true,
  operationWidth: 320,
  add: { show: true, api: role.save, auth: ['system:role:save'] },
  edit: { show: true, api: role.update, auth: ['system:role:update'] },
  delete: {
    show: true,
    api: role.deletes,
    auth: ['system:role:delete'],
    realApi: role.realDeletes,
    realAuth: ['system:role:realDeletes'],
  },
  recovery: { show: true, api: role.recoverys, auth: ['system:role:recovery'] },
  isDbClickEdit: false,
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: true },
  {
    title: '角色名称',
    dataIndex: 'name',
    search: true,
    rules: [{ required: true, message: '角色名称必填' }],
    width: 220,
  },
  {
    title: '角色标识',
    dataIndex: 'code',
    search: true,
    rules: [{ required: true, message: '角色标识必填' }],
    width: 180,
  },
  {
    title: '数据边界',
    dataIndex: 'data_scope',
    formType: 'select',
    dict: { data: ScopeList, translation: true },
    search: true,
    addDisplay: false,
    editDisplay: false,
    width: 180,
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    addDefaultValue: 1,
    width: 180,
    min: 0,
    max: 1000,
  },
  {
    title: '状态',
    dataIndex: 'status',
    search: true,
    formType: 'radio',
    dict: { name: 'data_status', props: { label: 'title', value: 'key' } },
    addDefaultValue: '1',
    width: 100,
  },
  {
    title: '备注',
    dataIndex: 'remark',
    hide: true,
    formType: 'textarea',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    addDisplay: false,
    editDisplay: false,
    search: true,
    formType: 'range',
  },
])
</script>

<script>
export default { name: 'system:role' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns">
      <!-- 排序列 -->
      <template #sort="{ record }">
        <a-input-number
          :default-value="record.sort"
          mode="button"
          :min="0"
          :max="1000"
          @change="changeSort($event, record.id)"
        />
      </template>
      <!-- 状态列 -->
      <template #status="{ record }">
        <a-switch
          :checked-value="1"
          unchecked-value="2"
          :default-checked="record.status === 1"
          @change="changeStatus($event, record)"
        />
      </template>
      <!-- 操作列 -->
      <template #operationCell="{ record }">
        <div v-if="record.code === 'superAdmin'" />
      </template>
      <!-- 操作前置插槽 -->
      <template #operationBeforeExtend="{ record }">
        <a-space v-if="record.code !== 'superAdmin' && !isRecovery" size="mini">
          <a-link @click="openMenuList(record)">
            <icon-menu /> 菜单权限
          </a-link>
          <a-link @click="openDataScopeList(record)">
            <icon-layers /> 数据权限
          </a-link>
        </a-space>
      </template>
    </ma-crud>

    <MenuPermission ref="mpRef" @success="() => crudRef.refresh()" />

    <DataPermission ref="dpRef" @success="() => crudRef.refresh()" />
  </div>
</template>

<style scoped>

</style>
