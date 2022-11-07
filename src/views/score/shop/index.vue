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
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { Message } from '@arco-design/web-vue'
import { auth } from '@/utils/common'

const crudRef = ref()

const onUpdateSort = async record => {
  console.log(record.sort)
  const res = await useApi.score.shop.update(record.id, { sort: record.sort })
  res.success && Message.success(res.message)
}
const isUpdateAuth = auth('course:basis:update')
const crud = reactive<BasicCrud>({
  isDbClickEdit: false,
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
    params.orderBy = ['sort', 'shop_id']
    params.orderType = ['desc', 'asc']
    params.withShop = true
    console.log(params)
  },
  recycleApi: useApi.score.shop.getRecycleList,
  beforeAdd: form => {
    form.avatar_id && (form.shop_id = form.avatar_id)
    form.course_id && (form.shop_id = form.course_id)
  },
  add: {
    show: true,
    api: useApi.score.shop.save,
    auth: ['score:shop:save'],
  },
  beforeEdit: form => {
    form.avatar_id && (form.shop_id = form.avatar_id)
    form.course_id && (form.shop_id = form.course_id)
    form.shop_id.toString()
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
    title: '商品ID',
    dataIndex: 'shop_id',
    formType: 'input',
    search: true,
    width: 80,
    addDisplay: false,
    editDisplay: false,
  },

  {
    title: '商品类型',
    dataIndex: 'shop_type',
    formType: 'select',
    search: true,
    multiple: false,
    width: 100,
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
          title: '头像类型',
          dataIndex: 'type',
          formType: 'select',
          search: true,
          hide: true,
          dict: {
            data: [
              {
                label: '头像',
                code: 1,
              },
              {
                label: '头像框',
                code: 2,
              },
            ],
            translation: true,
          },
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
    width: 100,
    addDefaultValue: 100,
    search: false,
    step: 10,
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
