<script setup lang="tsx">
import LearnRecord from '@/views/crm/user/components/ShopOrder/LearnRecord.vue'
</script>

<template>
  <a-tabs default-active-key="1">
    <a-tab-pane key="1" title="学习记录">
      <LearnRecord />
    </a-tab-pane>
    <a-tab-pane key="2" title="练习记录" />
    <a-tab-pane key="3" title="学情记录" />
  </a-tabs>
</template>

<style scoped>
</style>
