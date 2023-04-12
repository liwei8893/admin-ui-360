<template>
  <div class="w-full">
    <SelectTable v-bind="$attrs" :component="component" />
  </div>
</template>

<script lang="tsx" setup>
import type { BasicComponentType } from '@cps/basic-select'
import type { BasicColumn } from '@cps/ma-crud/types'
import SelectTable from './SelectTable.vue'
import { useDictStore } from '@/store'
import { useApi } from '@/api'
import { deepMerge } from '@/utils'

const props = defineProps<{
  component?: BasicColumn['component']
}>()
const dictStore = useDictStore()
const defaultComponent = {
  props: {
    tagField: 'ques_stem_text',
    recordModelField: 'id',
  },
  crud: {
    rowSelection: {
      showCheckedAll: true,
    },
    searchLabelWidth: '75px',
    pk: 'id',
    api: useApi.question.list.getCourseQuestion,
    autoRequest: false,
    isDbClickEdit: false,
  },
  columns: [
    {
      title: '试题ID',
      dataIndex: 'id',
      formType: 'input',
      search: true,
      hide: false,
      addDisplay: false,
      editDisplay: false,
    },
    {
      title: '所属题库',
      dataIndex: 'knows_id',
      formType: 'select',
      search: true,
      dict: {
        data: dictStore.getKnowDict,
        props: {
          label: 'title',
          value: 'key',
        },
        translation: true,
      },
      width: 220,
    },
    {
      title: '分类ID',
      dataIndex: 'classify_id',
      formType: 'select',
      search: true,
      dict: {
        name: 'questionSubject',
        props: {
          label: 'title',
          value: 'key',
        },
        translation: true,
      },
    },
    {
      title: '标题',
      dataIndex: 'ques_title',
      formType: 'input',
      search: true,
      width: 180,
    },
    {
      title: '文本题干',
      dataIndex: 'ques_stem_text',
      formType: 'input',
      search: true,
      hide: false,
      addDisplay: false,
      editDisplay: false,
    },
  ],
}
const component = ref<BasicComponentType['component']>(deepMerge(defaultComponent, props.component))
</script>

<script lang="tsx">
export default { name: 'SelectCourseQuestion' }
</script>

<style scoped>

</style>
