<script setup lang="tsx">
import type { ShopOrderItem } from '@/api/crm/crmShopOrder.ts'
import type { UserInfoType } from '@/types/users.ts'
import type { SelectOptionData } from '@arco-design/web-vue'
import { useApi } from '@/api'
import { useDictStore } from '@/store' // 假设已导出订单API
import { Message } from '@arco-design/web-vue'
import LearnRecord from '@/views/crm/user/components/LearnRecord.vue'
const emit = defineEmits<{
  (e: 'refresh'): void
}>()
 

function open(record?: ShopOrderItem) {
 
}
 
defineExpose({ open })
</script>

<template>
  <a-tabs default-active-key="2">
    <a-tab-pane key="1" title="学习记录">
      <div class="pl-5px">
        <LearnRecord></LearnRecord>
      </div>
    </a-tab-pane>
    <a-tab-pane key="2" title="练习记录"> </a-tab-pane>
    <a-tab-pane key="3" title="学情记录"> </a-tab-pane>
  </a-tabs>
</template>
<style scoped>
.flexcenter {
  display: flex;
  justify-content: center;
  margin: 15px 0px;
}
</style>