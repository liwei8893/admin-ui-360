<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import MaCrud from '@cps/ma-crud/index.vue'

const { courseShop } = useApi.course
const crudRef = ref<InstanceType<typeof MaCrud>>()

const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
  viewLayoutSetting: {
    isFull: true,
    layout: 'customer',
    cols: 1,
    viewType: 'modal',
  },
  beforeRequest: (params) => {
    params.withCourse = true
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'asc']
  },
  api: courseShop.getList,
  afterRequest: (data) => {
    data.forEach((item) => {
      item.title_rule = String(item.title_rule)
      item.show_rule = String(item.show_rule)
      item.vip_auth = String(item.vip_auth)
    })
  },
  recycleApi: courseShop.getRecycleList,
  add: {
    show: true,
    api: courseShop.save,
    auth: ['course:shop:save'],
  },
  edit: {
    show: true,
    api: courseShop.update,
    auth: ['course:shop:update'],
  },
  delete: {
    show: true,
    api: courseShop.deletes,
    auth: ['course:shop:delete'],
    realApi: courseShop.realDeletes,
    realAuth: ['course:shop:realDeletes'],
  },
  recovery: {
    show: true,
    api: courseShop.recoverys,
    auth: ['course:shop:recovery'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: 'ID',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: false,
    width: 100,
  },
  {
    title: '标题',
    dataIndex: 'title',
    formType: 'input',
    search: true,
    width: 180,
    span: 12,
  },
  {
    title: '副标题',
    dataIndex: 'title_desc',
    formType: 'textarea',
    search: true,
    width: 180,
    span: 12,
  },
  {
    title: '关联课程',
    dataIndex: 'course_id',
    formType: 'SelectCourse',
    width: 120,
    editDefaultValue: (record) => {
      return record.course_basis?.map(item => item.id) ?? []
    },
    customRender: ({ record }) => {
      return record?.course_basis?.map(item => item.title)?.join() ?? ''
    },
    rules: [{ required: true, message: '请关联课程' }],
    span: 12,
  },
  //   0:标题,副标题全部显示,1:只显示标题,2:只显示副标题
  {
    title: '标题规则',
    dataIndex: 'title_rule',
    formType: 'select',
    search: true,
    addDefaultValue: '1',
    rules: {
      required: true,
      message: '请输入0:标题,副标题全部显示,1:只显示标题,2:只显示副标题',
    },
    multiple: false,
    dict: {
      data: [
        {
          label: '标题全部显示',
          value: '0',
        },
        {
          label: '只显示标题',
          value: '1',
        },
        {
          label: '只显示副标题',
          value: '2',
        },
      ],
      translation: true,
    },
    width: 130,
    span: 12,
  },
  //   0:不显示,购买之后才显示,1:总是显示,2:会员认证显示
  {
    title: '显示规则',
    dataIndex: 'show_rule',
    formType: 'select',
    search: true,
    addDefaultValue: '0',
    rules: {
      required: true,
      message: '请输入0:不显示,购买之后才显示,1:总是显示,2:会员认证显示',
    },
    multiple: false,
    dict: {
      data: [
        {
          label: '购买后显示',
          value: '0',
        },
        {
          label: '总是显示',
          value: '1',
        },
      ],
      translation: true,
    },
    width: 130,
    span: 12,
  },
  //   show_rule=2时进行会员认证,2超级会员,3至尊会员
  {
    title: '会员认证',
    dataIndex: 'vip_auth',
    formType: 'select',
    search: true,
    multiple: false,
    dict: {
      data: [
        {
          label: '不认证',
          value: '0',
        },
        {
          label: '超级会员',
          value: '2',
        },
        {
          label: '至尊会员',
          value: '3',
        },
      ],
      translation: true,
    },
    width: 130,
    span: 12,
  },
  {
    title: 'pc端图片',
    dataIndex: 'image_pc',
    formType: 'SelectResource',
    type: 'image',
    multiple: false,
    component: {
      props: {
        mimeType: 'image',
      },
    },
    width: 130,
    span: 12,
  },
  {
    title: 'h5端图片',
    dataIndex: 'image_h5',
    formType: 'SelectResource',
    type: 'image',
    multiple: false,
    component: {
      props: {
        mimeType: 'image',
      },
    },
    width: 130,
    span: 12,
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    width: 100,
    span: 12,
  },
  {
    title: '详情页',
    dataIndex: 'detail',
    formType: 'editor',
    hide: true,
    span: 24,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入创建时间',
    },
    showTime: true,
    width: 160,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    rules: {
      required: true,
      message: '请输入更新时间',
    },
    showTime: true,
    width: 160,
  },
  {
    title: '删除时间',
    dataIndex: 'deleted_at',
    formType: 'date',
    addDisplay: false,
    editDisplay: false,
    hide: true,
    showTime: true,
  },
])
</script>

<script lang="tsx">
export default { name: 'course:shop' }
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <MaCrud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>
