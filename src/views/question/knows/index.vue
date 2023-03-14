<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import MaCrud from '@cps/ma-crud/index.vue'
import { Message } from '@arco-design/web-vue'
import { useApi } from '@/api'
import { auth } from '@/utils/common'

const crudRef = ref<InstanceType<typeof MaCrud>>()

const onUpdateSort = async (record) => {
  const res = await question.knows.update(record.id, { sort: record.sort })
  res.success && Message.success(res.message)
}

const { question } = useApi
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
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
  },
  api: question.knows.getList,
  afterRequest: (tableData) => {
    tableData.forEach((item) => {
      item.status = String(item.status)
      item.grade_id = String(item.grade_id)
      // item.tag_type = String(item.tag_type)
    })
  },
  add: {
    show: true,
    api: question.knows.save,
    auth: ['question:knows:save'],
  },
  edit: {
    show: true,
    api: question.knows.update,
    auth: ['question:knows:update'],
  },
  delete: {
    show: true,
    api: question.knows.deletes,
    auth: ['question:knows:delete'],
  },
})
const isUpdateAuth = auth('question:knows:update')
const columns = reactive<BasicColumn[]>([
  {
    title: '知识点ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '父级ID',
    dataIndex: 'parent_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '知识点等级',
    dataIndex: 'knows_grade',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '知识点规则',
    dataIndex: 'knows_rule',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '名称',
    dataIndex: 'name',
    formType: 'input',
    search: true,
    width: 240,
    rules: [{ required: true, message: '请输入名称' }],
  },
  {
    title: '状态:0:显示 1:隐藏',
    dataIndex: 'states',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    search: false,
    editDisplay: false,
    width: 125,
    customRender: ({ record }) => {
      return (
          <A-Input-Number
              mode="button"
              size="mini"
              disabled={!isUpdateAuth}
              v-model={record.sort}
              onBlur={() => {
                onUpdateSort(record)
              }}
          />
      )
    },
  },
  {
    title: '季节',
    dataIndex: 'season',
    formType: 'select',
    search: true,
    dict: {
      data: [
        {
          label: '春季',
          value: 1,
        },
        {
          label: '暑期',
          value: 2,
        },
        {
          label: '秋季',
          value: 3,
        },
        {
          label: '寒假',
          value: 4,
        },
      ],
      translation: true,
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'select',
    search: true,
    searchDefaultValue: '1',
    addDefaultValue: '1',
    dict: {
      name: 'data_status',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
  },
  {
    title: '删除时间',
    dataIndex: 'deleted_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '创建人',
    dataIndex: 'created_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '修改人',
    dataIndex: 'updated_id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '修改时间',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '年级',
    dataIndex: 'grade_id',
    formType: 'select',
    search: true,
    dict: {
      name: 'grade',
      props: {
        label: 'title',
        value: 'key',
      },
      translation: true,
    },
    rules: [{ required: true, message: '请选择年级' }],
  },
  {
    title: '封面',
    dataIndex: 'img',
    formType: 'QiniuUpload',
    accept: '.jpg,.jpeg,.png',
    search: false,
    display: false,
    hide: true,
  },
  {
    title: '关联课程',
    dataIndex: 'shop_id',
    formType: 'SelectCourse',
    width: 100,
    editDefaultValue: (record) => {
      return record.shop_id?.map(item => +item) ?? []
    },
    customRender: ({ record }) => {
      return record.shop_id?.length ?? 0
    },
    rules: [{ required: true, message: '请关联课程' }],
  },
])
</script>

<script lang="tsx">
export default { name: 'question:knows' }
</script>
