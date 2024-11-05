<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import DetailModal from '@/views/sta/hits/course/DetailModal.vue'

import { useModal } from '@cps/modal'

defineOptions({ name: 'sta:hits:course' })
const crudRef = ref()
const [registerModal, { openModal }] = useModal()
const crud = reactive<BasicCrud>({
  isDbClickEdit: false,
  rowSelection: undefined,
  searchCustomerLayout: true,
  searchLabelWidth: '75px',
  pk: 'id',
  operationColumn: true,
  operationWidth: 120,
  viewLayoutSetting: {
    layout: 'auto',
    cols: 1,
    viewType: 'modal',
    width: 600,
  },
  api: useApi.sta.courseHits,
  beforeRequest: (params) => {
  },
  export: { show: true, url: 'sta/hits/course/export', auth: ['sta:hits:course'] },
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
    dataIndex: 'hits',
    title: '点击量',
    formType: 'input',
    search: true,
    width: 130,
  },
])

function handleDetail(record: any) {
  openModal(true, record)
}
</script>

<template>
  <div class="ma-content-block justify-between p-4 lg:flex">
    <!-- CRUD 组件 -->
    <ma-crud ref="crudRef" :crud="crud" :columns="columns">
      <template #operationBeforeExtend="{ record }">
        <a-link @click="handleDetail(record)">
          详情
        </a-link>
      </template>
    </ma-crud>
    <DetailModal @register="registerModal" />
  </div>
</template>

<style scoped>

</style>
