<script setup lang="tsx">
import ConversionStaByCallDuration from '@/views/crm/transform/ConversionStaByCallDuration.vue'
import ConversionStaByGroup from '@/views/crm/transform/ConversionStaByGroup.vue'
import ConversionStaByPersonal from '@/views/crm/transform/ConversionStaByPersonal.vue'
import ConversionStaByPlatform from '@/views/crm/transform/ConversionStaByPlatform.vue'

defineOptions({ name: 'crm:transform' })

const selectedKeys = ref(['1'])

const reportTypeOptions = ref([
  { label: '总个人统计', value: '1' },
  { label: '总小组统计', value: '2' },
  { label: '总平台统计', value: '3' },
  { label: '通话时长统计', value: '4' },
])
</script>

<template>
  <div class="ma-content-block h-full flex justify-between p-4">
    <div class="h-full w-2/12 p-2 shadow divide-y">
      <div class="flex-center pb-2 text-lg font-500">
        统计维度
      </div>
      <a-menu v-model:selected-keys="selectedKeys" mode="vertical">
        <a-menu-item v-for="item in reportTypeOptions" :key="item.value">
          {{ item.label }}
        </a-menu-item>
      </a-menu>
    </div>
    <Transition name="ma-fade" mode="out-in" class="ml-4 w-10/12">
      <ConversionStaByPersonal v-if="selectedKeys.includes('1')" />
      <ConversionStaByGroup v-else-if="selectedKeys.includes('2')" />
      <ConversionStaByPlatform v-else-if="selectedKeys.includes('3')" />
      <ConversionStaByCallDuration v-else-if="selectedKeys.includes('4')" />
    </Transition>
  </div>
</template>

<style scoped>
</style>
