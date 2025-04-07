<script lang="ts" setup>
import type { BasicColumn } from '@cps/ma-crud/types'
import Resource from '@cps/basic-select/src/components/Resource.vue'
import { useVModel } from '@vueuse/core'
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
const showModal = ref(false)
const title = computed(() => getComponentProps.value?.title ?? '选择')
function openModal() {
  showModal.value = true
}
function handleOk() {
  modelValue.value = selected.value
  emit('ok', selected.value)
  showModal.value = false
}
function handleClose() {
  showModal.value = false
}
</script>

<script lang="ts">
export default { name: 'SelectResource' }
</script>

<template>
  <div class="w-full">
    <BasicSelect v-model="modelValue" type="input" :readonly="false" @on-open="openModal" />
    <a-modal v-bind="$attrs" v-model:visible="showModal" :title="title" fullscreen @ok="handleOk" @close="handleClose">
      <Resource v-if="showModal" v-model="selected" :mime-type="getComponentProps?.mimeType" :return-type="getComponentProps?.returnType" />
    </a-modal>
  </div>
</template>

<style scoped>

</style>
