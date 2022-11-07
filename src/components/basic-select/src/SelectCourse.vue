<template>
  <div class="w-full">
    <BasicSelect @onOpen="openModal" v-model:tagData="tagData"></BasicSelect>
    <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk" @close="closeModal">
      <ma-crud :crud="crud" :columns="columns" ref="crudRef" v-model:selected-keys="selected"></ma-crud>
    </BasicModal>
  </div>
</template>

<script lang="tsx">
export default {
  name: 'SelectCourse',
}
</script>

<script lang="tsx" setup>
import BasicSelect from './BasicSelect.vue'
import { BasicModal, useModalInner } from '@cps/modal'
import { isMobile } from '@/utils'
import { reactive, ref, shallowRef, watch } from 'vue'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
import { useVModel } from '@vueuse/core'

const props = defineProps({ modelValue: Array })
const emit = defineEmits(['ok', 'register', 'update:modelValue'])
const modelValue = useVModel(props, 'modelValue', emit)
const tagData = ref([])

const selected = ref([])

const crudRef = shallowRef()
const crud = reactive<BasicCrud>({
  rowSelection: {
    showCheckedAll: false,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  api: useApi.course.basis.getList,
  autoRequest: false,
  beforeRequest: params => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    params.select = 'id,title,price'
  },
  isDbClickEdit: false,
})
const columns = reactive<BasicColumn[]>([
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
])

watch(modelValue, () => {
  if (!crudRef.value.getTableData().length) {
    initRecord()
    return
  }
  const tableData = crudRef.value.getTableData().filter(item => selected.value.includes(item.id as never))
  tagData.value = tableData.map(item => item.title)
})

const initRecord = async () => {
  const { data } = await useApi.course.basis.getList({ id: modelValue.value })
  tagData.value = data.items.map(item => item.title)
  selected.value = modelValue.value as never[]
}

const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner()
const openModal = () => {
  setModalProps({ title: '选择课程', width: isMobile ? '100%' : '1200px', visible: true })
  crudRef.value.requestData()
}

const handleOk = async () => {
  console.log('ok')
  modelValue.value = selected.value
  closeModal()
}
</script>

<style scoped></style>
