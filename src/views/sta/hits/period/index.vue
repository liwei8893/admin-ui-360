<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns" />
  </div>
</template>

<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'

defineOptions({ name: 'sta:hits:period' })
const crudRef = ref()

const crud = reactive<BasicCrud>({
  isDbClickEdit: false,
  rowSelection: undefined,
  searchCustomerLayout: true,
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: false,
  operationWidth: 160,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  api: useApi.sta.periodHits,
  beforeRequest: (params) => {
  },
  export: { show: true, url: 'sta/hits/period/export', auth: ['sta:hits:period'] },
})
const columns = reactive<BasicColumn[]>([
  {
    dataIndex: 'course_basis_title',
    title: '课程名称',
    search: true,
    width: 130,
    customRender: ({ record }) => {
      return record.course_basis.title
    },
  },
  {
    dataIndex: 'title',
    title: '章节名称',
    search: true,
    width: 130,
  },
  {
    dataIndex: 'real_hits',
    title: '点击量',
    formType: 'input',
    search: true,
    width: 130,
  },
])
</script>

<style scoped>

</style>
