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
import { computed, PropType, reactive, ref, shallowRef, toRaw, unref, watch } from 'vue'
import { BasicColumn, BasicCrud, ComponentProps } from '@cps/ma-crud/types'
import { useVModel } from '@vueuse/core'

const props = defineProps({
  component: { type: Object },
  modelValue: { type: [Array, Object, String, Number] as PropType<any> },
})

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
  beforeRequest: params => {
    params.orderBy = ['sort', 'id']
    params.orderType = ['desc', 'desc']
  },
  isDbClickEdit: false,
}
const crud = reactive<BasicCrud>({ ...BasisCrud, ...getProps.component?.crud })
const columns = reactive<BasicColumn[]>(getProps.component?.columns ?? [])

const emit = defineEmits(['ok', 'register', 'update:modelValue'])
const modelValue = useVModel(props, 'modelValue', emit)
const [registerModal, { setModalProps, closeModal, changeOkLoading }] = useModalInner()
const openModal = () => {
  setModalProps({ title: getComponentProps?.title ?? '选择', width: isMobile ? '100%' : '1200px', visible: true })
  crudRef.value.requestData()
}
const tagData = ref([])
const handleOk = async () => {
  console.log('ok')
  const selectedValue = [...selected.value]
  console.log(selectedValue)
  const tableData = crudRef.value.getTableData().filter(item => selectedValue.includes(item.id as never))
  tagData.value = tableData.map(item => item[getComponentProps?.tagField ?? 'title'])
  closeModal()
  modelValue.value = selectedValue
}
</script>

<style scoped></style>
