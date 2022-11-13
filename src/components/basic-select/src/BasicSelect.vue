<script lang="ts" setup>
import { useVModel } from '@vueuse/core'
const props = defineProps<{ tagData?: string[] }>()

const emit = defineEmits(['onOpen', 'update:tagData'])

const openModal = () => {
  emit('onOpen', true)
}
const tagValue = useVModel(props, 'tagData', emit)
</script>

<script lang="ts">
export default { name: 'BasicSelect' }
</script>

<template>
  <div class="flex w-full space-x-2">
    <a-button type="primary" @click="openModal">
      <icon-select-all />选择
    </a-button>
    <a-input-tag v-model="tagValue" placeholder="请选择" :max-tag-count="3" readonly />
  </div>
</template>

<style scoped></style>
