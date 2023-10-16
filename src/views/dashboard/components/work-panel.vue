<template>
  <a-tabs class="tabs ma-content-block" default-active-key="1" lazy-load>
    <a-tab-pane key="1" title="会员新增表">
      <NewVipSta />
    </a-tab-pane>
    <a-tab-pane key="2" title="会员续费表">
      <RenewalSta />
    </a-tab-pane>
    <a-tab-pane key="3" title="会员退费表">
      <RefundSta />
    </a-tab-pane>
    <a-tab-pane key="4" title="用户地域分布">
      <ArealDistribution />
    </a-tab-pane>
    <a-tab-pane key="5" title="统计数据" destroy-on-hide>
      <Statistics />
    </a-tab-pane>
  </a-tabs>
</template>

<script lang="ts" setup>
import ArealDistribution from '@/views/dashboard/components/components/arealDistribution/index.vue'
import RenewalSta from '@/views/dashboard/components/components/renewalSta/index.vue'
import RefundSta from '@/views/dashboard/components/components/refundSta/index.vue'
import NewVipSta from '@/views/dashboard/components/components/newVipSta/index.vue'
import Statistics from '@/views/dashboard/components/statistics.vue'
</script>

<script lang="ts">
export default { name: 'WorkPanel' }
</script>

<style scoped>
.tabs :deep(.arco-tabs-content){
  padding-top: 0;
}
</style>
