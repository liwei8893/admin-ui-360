<template>
  <div class="flex w-full space-x-2">
    <a-input-tag v-if="type === 'tag'" v-model="tagValue" placeholder="请选择" :max-tag-count="3" :readonly="readonly" />
    <a-input v-else-if="type === 'input'" v-model="tagValue" placeholder="请选择" :readonly="readonly" allow-clear />
    <a-button type="primary" @click="openModal">
      <icon-select-all />选择
    </a-button>
  </div>
</template>

<script lang="ts" setup>
import { useVModel } from '@vueuse/core'

interface Props {
  modelValue?: string[] | string
  type?: 'tag' | 'input'
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), { type: 'tag', readonly: true })

const emit = defineEmits(['onOpen', 'update:modelValue'])

const openModal = () => {
  emit('onOpen', true)
}
const tagValue = useVModel(props, 'modelValue', emit)
</script>

<script lang="ts">
export default { name: 'BasicSelect' }
</script>

<style scoped></style>
