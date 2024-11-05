<script lang="tsx" setup>
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { isEmpty, isMobile } from '@/utils'
import { BasicModal, useModalInner } from '@cps/modal'
import { useVModel } from '@vueuse/core'
import BasicSelect from './BasicSelect.vue'

const props = defineProps<{
  component?: BasicColumn['component']
  modelValue?: string[] | number[]
}>()
const emit = defineEmits(['ok', 'register', 'update:modelValue'])
const getProps = computed(() => ({ ...unref(toRaw(props)) }))
const modelValue = useVModel(props, 'modelValue', emit)
const selected = ref<string[] | number[]>([])
const tagData = ref<string[] | number[]>([])
const getComponentProps = computed(() => unref(getProps).component?.props)
const readonly = computed(() => getComponentProps.value?.readonly ?? false)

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
const apiData = ref<any[]>([])
function remove(value: string | number) {
  const dataRe = !crudRef.value.getTableData().length ? apiData.value : crudRef.value.getTableData()
  const removeId = dataRe.find(item => item[getComponentProps.value?.tagField ?? 'title'] === value)?.id
  if (!removeId)
    return
  const index = modelValue.value?.findIndex(item => item === removeId)
  if (index) {
    modelValue.value?.splice(index, 1)
    selected.value = modelValue.value ?? []
  }
}

function clear() {
  selected.value = []
  modelValue.value = []
}

watch(modelValue, () => {
  if (!crudRef.value.getTableData().length && !isEmpty(modelValue.value)) {
    initRecord()
    return
  }
  const tableData = crudRef.value.getTableData().filter(item => selected.value?.includes(item[getComponentProps.value?.keyField ?? 'id'] as never))
  tagData.value = tableData.map(item => item[getComponentProps.value?.tagField ?? 'title'])
})

async function initRecord() {
  if (!crud.api)
    return
  const recordModelField = getComponentProps.value?.recordModelField ?? 'id'
  const { data } = await crud.api({ [recordModelField]: modelValue.value })
  if (data.items) {
    apiData.value = data.items
    tagData.value = data.items.map(item => item[getComponentProps.value?.tagField ?? 'title'])
  }
  else {
    apiData.value = data
    tagData.value = data.map(item => item[getComponentProps.value?.tagField ?? 'title'])
  }

  selected.value = modelValue.value ?? []
}

const [registerModal, { setModalProps, closeModal }] = useModalInner()
function openModal() {
  setModalProps({ title: getComponentProps.value?.title ?? '选择', width: isMobile ? '100%' : '1200px', visible: true })
  crudRef.value.requestData()
}
async function handleOk() {
  modelValue.value = selected.value
  closeModal()
}
</script>

<script lang="tsx">
export default { name: 'SelectTable' }
</script>

<template>
  <div class="w-full">
    <BasicSelect v-model="tagData" :readonly="readonly" @on-open="openModal" @remove="remove" @clear="clear" />
    <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk" @close="closeModal">
      <ma-crud ref="crudRef" v-model:selected-keys="selected" :crud="crud" :columns="columns" />
    </BasicModal>
  </div>
</template>

<style scoped></style>
