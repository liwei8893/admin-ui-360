<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup lang="ts">
import type { BasicCrud } from '@cps/ma-crud/types'
import { dict, dictType } from '@/api/system/dict'
import { Message } from '@arco-design/web-vue'
import { computed, reactive, ref } from 'vue'
import DataList from './dataList.vue'

defineOptions({ name: 'system:dict' })
const crudRef = ref()
const datalist = ref()

const isRecovery = computed(() => (crudRef.value ? crudRef.value.isRecovery : false))

async function changeStatus(status, id) {
  const response = await dictType.changeStatus({ id, status })
  if (response.success)
    Message.success(response.message)
}

async function openDictList(row) {
  datalist.value.open(row)
}

async function clearCache() {
  const res = await dict.clearCache()
  Message.success(res.message)
}
const crud = reactive<BasicCrud>({
  api: dictType.getTypeList,
  recycleApi: dictType.getRecycleTypeList,
  showIndex: false,
  searchLabelWidth: '75px',
  pageLayout: 'fixed',
  rowSelection: { showCheckedAll: true },
  operationColumn: true,
  operationWidth: 240,
  beforeRequest(params) {
    params.orderBy = ['id']
    params.orderType = ['desc']
  },
  add: { show: true, api: dictType.save, auth: ['system:dict:save'] },
  edit: { show: true, api: dictType.update, auth: ['system:dict:update'] },
  delete: {
    show: true,
    api: dictType.deletes,
    auth: ['system:dict:delete'],
    realApi: dictType.realDelete,
    realAuth: ['system:dict:realDeletes'],
  },
  recovery: { show: true, api: dictType.recoverys, auth: ['system:dict:recovery'] },
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: true },
  {
    title: '字典名称',
    dataIndex: 'name',
    search: true,
    width: 220,
    rules: [{ required: true, message: '字典名称必填' }],
  },
  {
    title: '字典标识',
    dataIndex: 'code',
    search: true,
    width: 260,
    rules: [{ required: true, message: '字典标识必填' }],
  },
  {
    title: '状态',
    dataIndex: 'status',
    search: true,
    formType: 'radio',
    dict: { name: 'data_status', props: { label: 'title', value: 'key' } },
    addDefaultValue: '1',
    width: 180,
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
    width: 180,
  },
])
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns">
      <!-- 操作前置扩展 -->
      <template #tableAfterButtons>
        <a-button v-auth="['system:dict:clearCache']" type="outline" @click="clearCache">
          清除字典缓存
        </a-button>
      </template>
      <!-- 字典标识列 -->
      <template #code="{ record }">
        <a-tooltip v-if="!isRecovery" content="点击查看字典数据">
          <a-link @click="openDictList(record)">
            {{ record.code }}
          </a-link>
        </a-tooltip>
        <span v-else>{{ record.code }}</span>
      </template>
      <!-- 状态列 -->
      <template #status="{ record }">
        <a-switch
          :checked-value="1"
          unchecked-value="2"
          :default-checked="record.status === 1"
          @change="changeStatus($event, record.id)"
        />
      </template>
      <template v-if="!isRecovery" #operationBeforeExtend="{ record }">
        <a-link @click="openDictList(record)">
          <icon-list /> 字典数据
        </a-link>
      </template>
    </ma-crud>

    <DataList ref="datalist" />
  </div>
</template>

<style scoped></style>
