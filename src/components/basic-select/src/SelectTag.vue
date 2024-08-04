<script lang="ts" setup>
import type { BasicColumn } from '@cps/ma-crud/types'
import SelectTable from './SelectTable.vue'
import { useApi } from '@/api'

const props = defineProps<{
  component?: BasicColumn['component']
}>()
const component = ref<BasicColumn['component']>({
  props: {
    tagField: 'name',
    recordModelField: 'id',
    ...props.component?.props,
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

<template>
  <div class="w-full">
    <SelectTable v-bind="$attrs" :component="component" :readonly="false" />
  </div>
</template>

<style scoped>

</style>
