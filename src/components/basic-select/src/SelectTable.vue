<template>
  <div class="w-full">
    <BasicSelect v-model="tagData" @on-open="openModal" />
    <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk" @close="closeModal">
      <ma-crud ref="crudRef" v-model:selected-keys="selected" :crud="crud" :columns="columns" />
    </BasicModal>
  </div>
</template>

<script lang="tsx" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useVModel } from '@vueuse/core'
import { forEach } from 'lodash-es'
import BasicSelect from './BasicSelect.vue'
import { isEmpty, isMobile } from '@/utils'

const props = defineProps<{
  component?: BasicColumn['component']
  modelValue?: string[] | number[]
}>()
const emit = defineEmits(['ok', 'register', 'update:modelValue'])
const getProps = computed(() => ({ ...unref(toRaw(props)) }))
const modelValue = useVModel(props, 'modelValue', emit)
const selected = ref<string[] | number[]>()
const tagData = ref([])
const getComponentProps = computed(() => unref(getProps).component?.props)

const crudRef = shallowRef()
const BasisCrud: BasicCrud = {
  rowSelection: {
    showCheckedAll: true,
  },
  searchLabelWidth: '75px',
  pk: 'id',
  autoRequest: false,
  beforeRequest: (params) => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
    Object.keys(getComponentProps.value ?? {})?.forEach((item) => {
      params[item] = getComponentProps.value?.[item]
    })
  },
  isDbClickEdit: false,
}
const crud = reactive<BasicCrud>({ ...BasisCrud, ...unref(getProps).component?.crud })
const columns = reactive<BasicColumn[]>(unref(getProps).component?.columns ?? [])

watch(modelValue, () => {
  if (!crudRef.value.getTableData().length && !isEmpty(modelValue.value)) {
    initRecord()
    return
  }
  const tableData = crudRef.value.getTableData().filter(item => selected.value?.includes(item[getComponentProps.value?.keyField ?? 'id'] as never))
  tagData.value = tableData.map(item => item[getComponentProps.value?.tagField ?? 'title'])
})

const initRecord = async () => {
  if (!crud.api)
    return
  const recordModelField = getComponentProps.value?.recordModelField ?? 'id'
  const { data } = await crud.api({ [recordModelField]: modelValue.value, ...unref(getComponentProps) })
  if (data.items)
    tagData.value = data.items.map(item => item[getComponentProps.value?.tagField ?? 'title'])
  else
    tagData.value = data.map(item => item[getComponentProps.value?.tagField ?? 'title'])

  selected.value = modelValue.value
}

const [registerModal, { setModalProps, closeModal }] = useModalInner()
const openModal = () => {
  setModalProps({ title: getComponentProps.value?.title ?? '选择', width: isMobile ? '100%' : '1200px', visible: true })
  crudRef.value.requestData()
}
const handleOk = async () => {
  modelValue.value = selected.value
  closeModal()
}
</script>

<script lang="tsx">
export default { name: 'SelectCourse' }
</script>

<style scoped></style>
