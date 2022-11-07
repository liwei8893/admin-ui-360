<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"></ma-crud>
  </div>
</template>
<script lang="tsx">
export default { name: 'course:basisType' }
</script>
<script setup lang="tsx">
import { ref, reactive } from 'vue'
import { useApi } from '@/api'
import { Message } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'

const crudRef = ref()

const switchStatus = async (value, record) => {
  const res = await useApi.course.basisType.changeStatus({ id: record.id, statusName: 'states', statusValue: value })
  res.success && Message.success(res.message)
}

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  api: useApi.course.basisType.getList,
  add: {
    show: true,
    api: useApi.course.basisType.save,
    auth: ['course:basisType:save'],
  },
  edit: {
    show: true,
    api: useApi.course.basisType.update,
    auth: ['course:basisType:update'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    search: false,
  },
  {
    title: '分类名称',
    dataIndex: 'name',
    formType: 'input',
    search: true,
  },
  {
    title: '状态',
    dataIndex: 'states',
    formType: 'select',
    search: true,
    dict: {
      data: [
        { label: '正常', code: '1' },
        { label: '禁用', code: '0' },
      ],
      translation: true,
      props: { label: 'label', value: 'code' },
    },
  },
  {
    title: '父ID',
    dataIndex: 'parent_id',
    formType: 'tree-select',
    dict: { url: 'course/basisType/tree' },
    editDefaultValue: record => {
      return record.parent_id == 0 ? undefined : record.parent_id
    },
    search: false,
  },
])
</script>
