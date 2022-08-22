<script lang="tsx">
export default { name: 'course:basis' }
</script>
<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef">
      <template #operationBeforeExtend="{ record }" v-auth="['course:basis:update']">
        <a-link type="primary" @click="onEdit(record)"> 购买记录</a-link>
        <a-link type="primary" @click="onEdit(record)"> 编辑</a-link>
        <a-link type="primary" @click="onEdit(record)"> 章节管理</a-link>
      </template>
    </ma-crud>
  </div>
</template>
<script setup lang="tsx">
import { ref, reactive } from 'vue'
import { Message } from '@arco-design/web-vue'
import { useApi } from '@/api'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import tool from '@/utils/tool'
import { useDictStore } from '@/store'

const crudRef = ref()

const onUpdateSort = async record => {
  console.log(record.sort)
  const res = await useApi.course.basis.update(record.id, { sort: record.sort })
  res.success && Message.success(res.message)
}

const onChangeSignupStatus = async () => {
  console.log('onChangeSignupStatus')
}
const onEdit = async record => {
  console.log(record)
}

const switchStatus = async (value, record) => {
  const res = await useApi.course.basis.changeCourseStatus({ id: record.id, value })
  res.success && Message.success(res.message)
}

const switchSignup = async (value, record) => {
  const res = await useApi.course.basis.changeStatus({ id: record.id, statusName: 'is_signup', statusValue: value })
  res.success && Message.success(res.message)
}

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.basis.getList,
  operationColumn: true,
  operationWidth: 280,
  operationColumnText: '操作',
  beforeRequest: params => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
  },
  isDbClickEdit: false,
  recycleApi: useApi.course.basis.getRecycleList,
  add: {
    show: true,
    api: useApi.course.basis.save,
    auth: ['course:basis:save'],
  },
  edit: {
    show: false,
    api: useApi.course.basis.update,
    auth: ['course:basis:update'],
  },
  delete: {
    show: true,
    api: useApi.course.basis.deletes,
    auth: ['course:basis:delete'],
  },
  recovery: {
    show: true,
    api: useApi.course.basis.recoverys,
    auth: ['course:basis:recovery'],
  },
  export: { show: true, url: 'course/basis/export', auth: ['course:basis:export'] },
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  {
    title: '标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
  },
  {
    title: '课程类型',
    dataIndex: 'course_type',
    formType: 'select',
    dict: { data: dictStore.getCourseTypeDict, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 100,
  },
  {
    title: '课程价格',
    dataIndex: 'price',
    formType: 'input',
    search: false,
    width: 100,
    customRender: ({ record }) => {
      return <span>{tool.groupSeparator(record.price)}</span>
    },
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input',
    search: false,
    width: 130,
    customRender: ({ record }) => {
      return (
        <A-Input-Number
          mode="button"
          size="mini"
          v-model={record.sort}
          onBlur={() => {
            onUpdateSort(record)
          }}
        />
      )
    },
  },
  {
    title: '是否上架',
    dataIndex: 'states',
    formType: 'select',
    dict: { data: dictStore.getCourseStatusDict, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 100,
    searchDefaultValue: '5',
    customRender: ({ record }) => {
      return (
        <A-Switch
          checkedValue={5}
          uncheckedValue={3}
          onChange={event => {
            switchStatus(event, record)
          }}
          defaultChecked={record.states === '5'}
        />
      )
    },
  },
  {
    title: '是否报名',
    dataIndex: 'is_signup',
    formType: 'select',
    dict: { data: dictStore.getCourseSignupDict, translation: true, props: { label: 'title', value: 'key' } },
    search: true,
    width: 100,
    searchDefaultValue: '1',
    customRender: ({ record }) => {
      return (
        <A-Switch
          checkedValue={1}
          uncheckedValue={0}
          onChange={event => {
            switchSignup(event, record)
          }}
          defaultChecked={record.is_signup === '1'}
        />
      )
    },
  },
])
</script>
