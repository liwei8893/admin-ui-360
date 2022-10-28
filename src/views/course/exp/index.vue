<script lang="tsx">
export default { name: 'course:exp' }
</script>
<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"> </ma-crud>
  </div>
</template>
<script setup lang="tsx">
import { ref, reactive } from 'vue'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'

const crudRef = ref()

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
  api: useApi.course.courseIndex.getList,
  add: {
    show: true,
    api: useApi.course.courseIndex.save,
    auth: ['course:exp:save'],
  },
  edit: {
    show: true,
    api: useApi.course.courseIndex.update,
    auth: ['course:exp:update'],
  },
  delete: {
    show: true,
    api: useApi.course.courseIndex.deletes,
    auth: ['course:exp:delete'],
  },
})

const columns = reactive<BasicColumn[]>([
  {
    title: '',
    dataIndex: 'id',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '课程名称',
    dataIndex: 'course_name',
    formType: 'input',
    search: true,
  },
  {
    title: '副标题',
    dataIndex: 'sub_title',
    formType: 'textarea',
    search: false,
  },
  {
    title: '排序',
    dataIndex: 'sort',
    formType: 'input-number',
    search: false,
  },
  {
    title: '图片地址',
    dataIndex: 'img_url',
    formType: 'upload',
    search: false,
    multiple: false,
    chunk: false,
    type: 'image',
  },
  {
    title: '视频地址',
    dataIndex: 'video_url',
    formType: 'upload',
    search: false,
    type: 'video',
    chunk: true,
  },
  {
    title: '类型名称',
    dataIndex: 'type_name',
    formType: 'input',
    search: false,
    hide: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '类型',
    dataIndex: 'type',
    formType: 'select',
    search: true,
    searchDefaultValue: 4,
    dict: {
      data: [
        {
          label: '同步课',
          code: 4,
        },
        {
          label: '大招课',
          code: 5,
        },
        {
          label: '素养课',
          code: 6,
        },
      ],
      translation: true,
    },
  },
  {
    title: '手机跳转',
    dataIndex: 'nav_to',
    formType: 'input',
    search: false,
    hide: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: 'pc图片地址',
    dataIndex: 'pc_img_url',
    formType: 'input',
    search: false,
    hide: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '年级',
    dataIndex: 'grade',
    formType: 'select',
    search: true,
    multiple: true,
    dict: {
      data: [
        {
          label: '1年级',
          code: 1,
        },
        {
          label: '2年级',
          code: 2,
        },
        {
          label: '3年级',
          code: 3,
        },
        {
          label: '4年级',
          code: 4,
        },
        {
          label: '5年级',
          code: 5,
        },
        {
          label: '6年级',
          code: 6,
        },
        {
          label: '7年级',
          code: 7,
        },
        {
          label: '8年级',
          code: 8,
        },
        {
          label: '9年级',
          code: 9,
        },
        {
          label: '高中',
          code: 10,
        },
      ],
      translation: true,
    },
  },
  {
    title: '科目',
    dataIndex: 'subject',
    formType: 'select',
    search: true,
    dict: {
      data: [
        {
          label: '语文',
          code: 1,
        },
        {
          label: '数学',
          code: 2,
        },
        {
          label: '英语',
          code: 3,
        },
        {
          label: '物理',
          code: 4,
        },
        {
          label: '化学',
          code: 5,
        },
        {
          label: '生物',
          code: 6,
        },
        {
          label: '地理',
          code: 7,
        },
        {
          label: '政治',
          code: 8,
        },
        {
          label: '历史',
          code: 9,
        },
      ],
      translation: true,
    },
  },
])
</script>
