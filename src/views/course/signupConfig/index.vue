<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :columns="columns" :crud="crud" />
  </div>
</template>

<script lang="tsx" setup>
import { Message } from '@arco-design/web-vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useDictStore } from '@/store'
import { useApi } from '@/api'

const numberOperation = (newValue, id, numberName) => {
  useApi.course.signupConfig
    .numberOperation({ id, numberName, numberValue: newValue })
    .then((res) => {
      res.success && Message.success(res.message)
    })
    .catch((e) => {
      console.error(e)
    })
}

const switchStatus = (statusValue, id, statusName) => {
  useApi.course.signupConfig
    .changeStatus({ id, statusName, statusValue })
    .then((res) => {
      res.success && Message.success(res.message)
    })
    .catch((e) => {
      console.error(e)
    })
}

const onUpdateSort = async (record) => {
  const res = await useApi.course.signupConfig.update(record.id, { sort: record.sort })
  res.success && Message.success(res.message)
}

const dictStore = useDictStore()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.signupConfig.getList,
  recycleApi: useApi.course.signupConfig.getRecycleList,
  isDbClickEdit: false,
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.withCourse = true
    params.withGrade = true
  },
  operationColumn: true,
  operationWidth: 200,
  add: {
    show: true,
    api: useApi.course.signupConfig.save,
    auth: ['course:signupConfig:save'],
  },
  edit: {
    show: true,
    api: useApi.course.signupConfig.update,
    auth: ['course:signupConfig:update'],
  },
  delete: {
    show: true,
    api: useApi.course.signupConfig.deletes,
    auth: ['course:signupConfig:delete'],
    realApi: useApi.course.signupConfig.realDeletes,
    realAuth: ['course:signupConfig:realDeletes'],
  },
  recovery: {
    show: true,
    api: useApi.course.signupConfig.recoverys,
    auth: ['course:signupConfig:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '课程名称',
    dataIndex: 'title',
    formType: 'input',
    width: 180,
    search: true,
  },
  {
    title: '金额',
    dataIndex: 'price',
    formType: 'input-number',
    search: true,
    width: 100,
  },
  {
    title: '天数',
    dataIndex: 'day',
    formType: 'input-number',
    search: true,
    width: 100,
  },
  {
    title: '报名年数',
    dataIndex: 'real_year',
    formType: 'input-number',
    search: true,
    width: 120,
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    search: false,
    width: 130,
    addDefaultValue: 0,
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
    title: '关联课程',
    dataIndex: 'course_ids',
    formType: 'SelectCourse',
    width: 260,
    editDefaultValue: (record) => {
      return record?.course_signup?.map(item => item.id) ?? []
    },
    customRender: ({ record }) => {
      const tagData = record?.course_signup?.map(item => item.title) ?? []
      return <A-Input-Tag default-value={tagData} style={'width:250px'} max-tag-count={1} readonly />
    },
  },
  {
    title: '关联年级',
    dataIndex: 'grade_ids',
    formType: 'select',
    width: 170,
    multiple: true,
    dict: { data: dictStore.getGradeDict, translation: true, props: { label: 'title', value: 'key' } },
    editDefaultValue: (record) => {
      return record?.grade_signup?.map(item => item.key) ?? []
    },
    customRender: ({ record }) => {
      const tagData = record?.grade_signup?.map(item => item.title) ?? []
      return <A-Input-Tag default-value={tagData} style={'width:120px'} max-tag-count={1} readonly />
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    formType: 'textarea',
  },
])
</script>

<script lang="tsx">
export default { name: 'course:signupConfig' }
</script>
