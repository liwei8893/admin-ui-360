<script setup lang="ts">
defineProps<{
  title: string
}>()
const expand = defineModel({ default: true })
const toggleExpand = useToggle(expand)
</script>

<template>
  <div class="flex items-center justify-between px-[10px]">
    <div class="flex items-center text-sm">
      <div class="mr-[10px] h-[13px] w-[5px] bg-blue-500" />
      <div><b>{{ title }}</b></div>
    </div>
    <div class="cursor-pointer select-none text-[12px] text-[#3b82f6] font-medium" @click="toggleExpand()">
      {{ expand ? "收缩" : "展开" }}
      <icon-double-down v-if="!expand" />
      <icon-double-up v-if="expand" />
    </div>
  </div>
</template>

<style scoped>

</style>
