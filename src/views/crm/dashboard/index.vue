<script setup lang="tsx">
import BriefingBoard from '@/views/crm/dashboard/BriefingBoard.vue'
import Follow from '@/views/crm/dashboard/Follow.vue'
import Schedule from '@/views/crm/dashboard/Schedule.vue'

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
