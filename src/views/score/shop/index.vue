<script lang="tsx">
export default { name: 'score:shop' }
</script>
<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :crud="crud" :columns="columns" ref="crudRef"> </ma-crud>
  </div>
</template>
<script setup lang="tsx">
import { ref, reactive } from 'vue'
import { useApi } from '@/api'
import { BasicColumn, BasicCrud } from '@cps/ma-crud/types'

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
  api: useApi.score.shop.getList,
  beforeRequest: params => {
    params.withShop = true
  },
  recycleApi: useApi.score.shop.getRecycleList,
  add: {
    show: true,
    api: useApi.score.shop.save,
    auth: ['score:shop:save'],
  },
  edit: {
    show: true,
    api: useApi.score.shop.update,
    auth: ['score:shop:update'],
  },
  delete: {
    show: true,
    api: useApi.score.shop.deletes,
    auth: ['score:shop:delete'],
    realApi: useApi.score.shop.realDeletes,
    realAuth: ['score:shop:realDeletes'],
  },
  recovery: {
    show: true,
    api: useApi.score.shop.recoverys,
    auth: ['score:shop:recovery'],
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
  },
  {
    title: '商品类型',
    dataIndex: 'shop_type',
    formType: 'select',
    search: true,
    multiple: false,
    addDefaultValue: 'avatar',
    dict: {
      data: [
        {
          label: '头像',
          code: 'avatar',
        },
        {
          label: '课程',
          code: 'courseBasis',
        },
      ],
      translation: true,
    },
    control: (val, form) => {
      if (val === 'avatar') {
        return {
          avatar_id: { display: true },
          course_id: { display: false },
        }
      }
      if (val === 'courseBasis') {
        return {
          avatar_id: { display: false },
          course_id: { display: true },
        }
      }
    },
  },
  {
    title: '商品ID',
    dataIndex: 'shop_id',
    formType: 'input',
    search: true,
    addDisplay: false,
    editDisplay: false,
  },
  {
    title: '头像ID',
    dataIndex: 'avatar_id',
    formType: 'SelectTable',
    hide: true,
    component: {
      crud: {
        api: useApi.score.avatar.getList,
        beforeRequest: params => {
          params.orderBy = ['sort', 'id']
          params.orderType = ['desc', 'desc']
          params.pageSize = 5
          params.excludeShop = true
        },
      },
      columns: [
        {
          title: 'ID',
          dataIndex: 'id',
          formType: 'input',
          search: true,
        },
        {
          title: '头像',
          dataIndex: 'url',
          formType: 'input',
          customRender: ({ record }) => {
            const { url } = record
            return <a-image src={url} width="50" height="50" />
          },
        },
      ],
      props: {
        title: '选择头像',
        tagField: 'id',
      },
    },
  },
  {
    title: '课程ID',
    dataIndex: 'course_id',
    formType: 'SelectTable',
    hide: true,
    component: {
      crud: {
        api: useApi.course.basis.getList,
        beforeRequest: params => {
          params.orderBy = ['sort', 'id']
          params.orderType = ['desc', 'desc']
          params.pageSize = 10
          params.excludeShop = true
          params.is_give = 1
        },
      },
      columns: [
        {
          title: 'ID',
          dataIndex: 'id',
          formType: 'input',
          search: true,
        },
        {
          title: '课程名称',
          dataIndex: 'title',
          formType: 'input',
          search: true,
        },
      ],
      props: {
        title: '选择课程',
        tagField: 'title',
      },
    },
  },
  {
    title: '商品详情',
    dataIndex: 'shop_id',
    formType: 'input',
    search: false,
    addDisplay: false,
    editDisplay: false,
    customRender: ({ record }) => {
      const { shop_type, shop } = record
      const avatarNode = <a-image src={shop.url} width="50" height="50" />
      const courseNode = <span>{shop.title}</span>
      return shop_type === 'avatar' ? avatarNode : courseNode
    },
  },
  {
    title: '积分数',
    dataIndex: 'score',
    formType: 'input-number',
    addDefaultValue: 100,
    search: false,
    step: 10,
  },
  {
    title: '',
    dataIndex: 'created_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'updated_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
  {
    title: '',
    dataIndex: 'deleted_at',
    formType: 'input',
    addDisplay: false,
    editDisplay: false,
    hide: true,
  },
])
</script>
