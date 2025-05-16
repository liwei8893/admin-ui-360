<script setup lang="tsx">
import LearningRecord from '@/views/crm/user/components/BiuniQue/LearningRecord.vue'
import Schedule from '@/views/crm/user/components/BiuniQue/Schedule.vue'
</script>

<template>
  <a-tabs default-active-key="1">
    <a-tab-pane key="1" title="排课记录">
      <Schedule />
    </a-tab-pane>
    <a-tab-pane key="2" title="学习记录">
      <LearningRecord />
    </a-tab-pane>
    <a-tab-pane key="3" title="练习记录" />
    <!-- <a-tab-pane key="3" title="练习记录" /> -->
  </a-tabs>
</template>

<style scoped>
</style>
