<script lang="ts">
export default { name: 'users:list' }
</script>
<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef">
      <!-- 状态列 -->
      <template #status="{ record }">
        <a-switch
          :checked-value="1"
          unchecked-value="0"
          @change="switchStatus($event, record)"
          :default-checked="record.status === 1"
        />
      </template>
    </ma-crud>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive } from 'vue'
import users from '@/api/users/users'
import { Message } from '@arco-design/web-vue'
import { useDictStore } from '@/store'
import { BasicColumn } from '@cps/ma-crud/types/columns'

const crudRef = ref()
const dictStore = useDictStore()

import { viewComponent } from '@/views/setting/code/js/vars.js'
import { BasicCrud } from '@cps/ma-crud/types/crud'

/**
 * 表单组件类型直接获取代码生成器里定义的页面控件
 */
const viewComponentArray = viewComponent.map(item => item.value)
console.log(viewComponentArray)

const numberOperation = (newValue, id, numberName) => {
  users
    .numberOperation({ id, numberName, numberValue: newValue })
    .then(res => {
      res.success && Message.success(res.message)
    })
    .catch(e => {
      console.log(e)
    })
}

const switchStatus = (status, record) => {
  users
    .changeStatus({ id: record.id, status, statusName: 'status' })
    .then(res => {
      res.success && Message.success(res.message)
    })
    .catch(e => {
      console.log(e)
    })
}

const crud = reactive<BasicCrud>({
  searchLabelWidth: '75px',
  showIndex: false,
  pk: 'id',
  api: users.getList,
  add: {
    show: true,
    api: users.save,
    auth: ['users:list:save'],
  },
  edit: {
    show: true,
    api: users.update,
    auth: ['users:list:update'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '模糊搜索',
    dataIndex: 'keywords',
    formType: 'input',
    search: true,
    hide: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '用户姓名',
    dataIndex: 'user_name',
    formType: 'input',
    search: true,
    width: 150,
  },
  {
    title: '手机号',
    dataIndex: 'mobile',
    formType: 'input',
    search: true,
    width: 130,
  },
  {
    title: '所属平台',
    dataIndex: 'platform',
    formType: 'select',
    search: true,
    dict: { data: dictStore.getPlatformDict },
    searchDefaultValue: undefined,
    width: 100,
  },
  {
    title: '年级',
    dataIndex: 'grade_id',
    formType: 'select',
    dict: { data: dictStore.getGradeDict },
    search: true,
  },
  {
    title: '会员类型',
    dataIndex: 'vipType',
    width: 100,
    formType: 'select',
  },
  {
    title: '用户类型',
    dataIndex: 'user_type',
    width: 100,
    formType: 'select',
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    width: 100,
    align: 'center',
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'input',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    addDisplay: false,
    editDisplay: false,
    search: true,
    formType: 'range',
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
  },
])
</script>
