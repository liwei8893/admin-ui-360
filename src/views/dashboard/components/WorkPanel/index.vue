<script setup lang="tsx">
import BriefingBoard from './BriefingBoard.vue'
import Follow from './Follow.vue'
import Schedule from './Schedule.vue'

defineOptions({ name: 'crm:dashboard' })
</script>

<template>
  <div class="flex space-x-2">
    <div class="flex-1">
      <BriefingBoard class="mb-2" />
      <Follow />
    </div>
    <div class="w-500px bg-white">
      <Schedule />
    </div>
  </div>
</template>

<style scoped>

</style>
