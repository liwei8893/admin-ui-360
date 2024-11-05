<script lang="ts" setup>
import StWelcome from '@/views/dashboard/components/components/st-welcome.vue'

defineOptions({ name: 'WorkPanel' })
</script>

<template>
  <StWelcome />
</template>

<style scoped>
.tabs :deep(.arco-tabs-content) {
  padding-top: 0;
}
</style>
