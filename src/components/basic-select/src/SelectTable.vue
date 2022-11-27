<template>
  <div class="w-full">
    <BasicSelect v-model:tagData="tagData" @on-open="openModal" />
    <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk" @close="closeModal">
      <ma-crud ref="crudRef" v-model:selected-keys="selected" :crud="crud" :columns="columns" />
    </BasicModal>
  </div>
</template>

<script lang="tsx" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import type { BasicColumn, BasicCrud, ComponentProps } from '@cps/ma-crud/types'
import { useVModel } from '@vueuse/core'
import BasicSelect from './BasicSelect.vue'
import { isMobile } from '@/utils'

const props = defineProps({
  component: { type: Object },
  modelValue: { type: [Array, Object, String, Number] as PropType<any> },
})

const emit = defineEmits(['ok', 'register', 'update:modelValue'])

type GetPropsType = Pick<BasicColumn, 'component'> & { modelValue: Array<any> }
const getProps: GetPropsType = { ...unref(toRaw(props)) } as GetPropsType
const getComponentProps: ComponentProps = getProps.component?.props as ComponentProps

const selected = ref([])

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
  },
  isDbClickEdit: false,
}
const crud = reactive<BasicCrud>({ ...BasisCrud, ...getProps.component?.crud })
const columns = reactive<BasicColumn[]>(getProps.component?.columns ?? [])

const modelValue = useVModel(props, 'modelValue', emit)
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner()
const openModal = () => {
  setModalProps({ title: getComponentProps?.title ?? '选择', width: isMobile ? '100%' : '1200px', visible: true })
  crudRef.value.requestData()
}
const tagData = ref([])
const handleOk = async () => {
  const selectedValue = [...selected.value]
  const tableData = crudRef.value.getTableData().filter(item => selectedValue.includes(item.id as never))
  tagData.value = tableData.map(item => item[getComponentProps?.tagField ?? 'title'])
  closeModal()
  modelValue.value = selectedValue
}
</script>

<script lang="tsx">
export default { name: 'SelectCourse' }
</script>

<style scoped></style>
