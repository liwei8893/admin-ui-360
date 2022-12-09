<template>
  <div class="w-full">
    <SelectTable v-bind="$attrs" :component="component" />
  </div>
</template>

<script lang="ts" setup>
import type { BasicComponentType } from '@cps/basic-select'
import SelectTable from './SelectTable.vue'
import { useApi } from '@/api'

const component = ref<BasicComponentType['component']>({
  props: {
    tagField: 'name',
    recordModelField: 'id',
  },
  crud: {
    rowSelection: {
      showCheckedAll: false,
    },
    searchLabelWidth: '75px',
    pk: 'id',
    api: useApi.system.tag.getList,
    autoRequest: false,
    beforeRequest: (params) => {
    },
    isDbClickEdit: false,
  },
  columns: [
    {
      title: 'ID',
      dataIndex: 'id',
      formType: 'input',
      search: true,
      hide: false,
      addDisplay: false,
      editDisplay: false,
    },
    {
      title: '名称',
      dataIndex: 'name',
      formType: 'input',
      search: true,
      hide: false,
      addDisplay: false,
      editDisplay: false,
    },
  ],
})
</script>

<script lang="ts">
export default { name: 'SelectTag' }
</script>

<style scoped>

</style>
