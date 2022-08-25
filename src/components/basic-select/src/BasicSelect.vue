<template>
  <div class="flex w-full space-x-2">
    <a-button type="primary" @click="openModal"><icon-select-all />选择</a-button>
    <a-input-tag v-model="tagData" placeholder="请选择" :max-tag-count="3" readonly />
  </div>
</template>

<script lang="ts">
export default {
  name: 'BasicSelect',
}
</script>

<script lang="ts" setup>
const props = defineProps({
  tagData: {
    type: Array,
    default() {
      return []
    },
  },
})
const emit = defineEmits(['onOpen'])
const openModal = () => {
  emit('onOpen', true)
}
</script>

<style scoped></style>
