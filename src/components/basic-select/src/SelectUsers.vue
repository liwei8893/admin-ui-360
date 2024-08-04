<script lang="ts" setup>
import type { BasicComponentType } from '@cps/basic-select'
import SelectTable from './SelectTable.vue'
import { useApi } from '@/api'

const { isTeacher = true, isAssistant = false } = defineProps<{
  isTeacher?: boolean
  isAssistant?: boolean
}>()
const component = ref<BasicComponentType['component']>({
  props: {
    tagField: 'user_name',
    recordModelField: 'id',
  },
  crud: {
    rowSelection: {
      showCheckedAll: false,
      type: 'radio',
    },
    searchLabelWidth: '75px',
    pk: 'id',
    api: useApi.users.user.getList,
    autoRequest: false,
    beforeRequest: (params) => {
      params.is_teacher = isTeacher ? 1 : 0
      params.is_assistant = isAssistant ? 1 : 0
    },
    isDbClickEdit: false,
  },
  columns: [
    {
      title: '模糊搜索',
      dataIndex: 'keywords',
      formType: 'input',
      search: true,
      hide: true,
      addDisplay: false,
      editDisplay: false,
    },
    {
      title: '用户姓名',
      dataIndex: 'user_name',
      formType: 'input',
      width: 150,
    },
    {
      title: '手机号',
      dataIndex: 'mobile',
      formType: 'input',
      search: true,
      width: 130,
      editReadonly: true,
    },
  ],
})
</script>

<script lang="ts">
export default { name: 'SelectUsers' }
</script>

<template>
  <div class="w-full">
    <SelectTable v-bind="$attrs" :component="component" />
  </div>
</template>

<style scoped>

</style>
