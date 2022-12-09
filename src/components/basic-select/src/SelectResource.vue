<template>
  <div class="w-full">
    <BasicSelect v-model="modelValue" type="input" :readonly="false" @on-open="openModal" />
    <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk" @close="handleClose">
      <Resource v-model="selected" :mime-type="getComponentProps?.mimeType" />
    </BasicModal>
  </div>
</template>

<script lang="ts" setup>
import { BasicModal, useModalInner } from '@cps/modal'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useVModel } from '@vueuse/core'
import Resource from '@cps/basic-select/src/components/Resource.vue'
import BasicSelect from './BasicSelect.vue'

const props = defineProps<{
  component?: BasicColumn['component']
  modelValue?: string
}>()
const emit = defineEmits(['ok', 'register', 'update:modelValue'])
const getProps = computed(() => ({ ...unref(toRaw(props)) }))
const modelValue = useVModel(props, 'modelValue', emit)
const selected = ref<string>('')

const getComponentProps = computed(() => unref(getProps).component?.props)
const [registerModal, { setModalProps, closeModal }] = useModalInner()
const openModal = () => {
  setModalProps({ title: getComponentProps.value?.title ?? '选择', fullscreen: true, visible: true })
}
const handleOk = () => {
  modelValue.value = selected.value
  closeModal()
}
const handleClose = () => {
  closeModal()
}
</script>

<script lang="ts">
export default { name: 'SelectResource' }
</script>

<style scoped>

</style>
