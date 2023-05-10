<template>
  <div class="w-full">
    <BasicSelect v-model="tagData" @on-open="openModal" />
    <BasicModal v-bind="$attrs" @close="closeModal" @ok="handleOk" @register="registerModal">
      <ma-crud ref="crudRef" v-model:selected-keys="selected" :columns="columns" :crud="crud" />
    </BasicModal>
  </div>
</template>

<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { BasicModal, useModalInner } from '@cps/modal'
import { useVModel } from '@vueuse/core'
import BasicSelect from './BasicSelect.vue'
import { useDictStore } from '@/store'
import { isArray, isMobile } from '@/utils'
import { useApi } from '@/api'

const props = defineProps<{
  component?: BasicColumn['component']
  modelValue: number
}>()
const emit = defineEmits(['ok', 'register', 'update:modelValue'])
const modelValue = useVModel(props, 'modelValue', emit)
const tagData = ref([])

const selected = ref()

const crudRef = shallowRef()
const crud = reactive<BasicCrud>({
  rowSelection: {
    type: 'radio',
    showCheckedAll: false,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.basis.getList,
  autoRequest: false,
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.select = 'id,title,price,course_title'
    params.withBasisGrade = true
  },
  isDbClickEdit: false,
  ...unref(props).component?.crud,
})
const dictStore = useDictStore()
const columns = reactive<BasicColumn[]>([
  ...unref(props).component?.columns ?? [
    {
      title: 'ID',
      dataIndex: 'id',
      formType: 'input',
      search: true,
      width: 90,
    },
    {
      title: '标题',
      dataIndex: 'title',
      formType: 'input',
      search: true,
      width: 180,
    },
    {
      title: '价格',
      dataIndex: 'price',
      search: false,
      width: 110,
    },
    {
      title: '课程类型',
      dataIndex: 'course_title',
      formType: 'select',
      dict: { data: dictStore.getCourseBasisTypeDict, translation: true, props: { label: 'title', value: 'key' } },
      search: true,
      width: 100,
    },
    {
      title: '年级',
      dataIndex: 'grade',
      formType: 'select',
      multiple: true,
      dict: { data: dictStore.getGradeDict, translation: true, props: { label: 'title', value: 'key' } },
      search: true,
      width: 100,
      editDefaultValue: (record) => {
        return record.basis_grade?.map(item => item.key)
      },
      customRender: ({ record }) => {
        return <span>{record.basis_grade?.map(item => item.title).join()}</span>
      },
    },
    {
      title: '单独购买',
      dataIndex: 'is_give',
      formType: 'select',
      search: true,
      hide: true,
      width: 100,
      addDisplay: false,
      dict: {
        data: [
          { title: '是', key: 1 },
          { title: '否', key: 0 },
        ],
        translation: true,
        props: { label: 'title', value: 'key' },
      },
    },
  ],
])

watch(modelValue, () => {
  if (!crudRef.value.getTableData().length && modelValue.value) {
    initRecord()
    return
  }
  const tableData = crudRef.value.getTableData().filter(item => selected.value.includes(item.id as never))
  tagData.value = tableData.map(item => item.title)
})

async function initRecord() {
  const { data } = await useApi.course.basis.getList({ id: modelValue.value })
  tagData.value = data.items.map(item => item.title)
  selected.value = modelValue.value
}

const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner()
function openModal() {
  setModalProps({ title: '选择课程', width: isMobile ? '100%' : '1200px', visible: true })
  crudRef.value.requestData()
}

async function handleOk() {
  modelValue.value = (isArray(selected.value) && selected.value.length) ? selected.value[0] : selected.value
  closeModal()
}
</script>

<script lang="tsx">
export default { name: 'SelectCourse' }
</script>

<style scoped></style>
