<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup lang="ts">
import { useUserStore } from '@/store'
import Statistics from '@/views/dashboard/components/statistics.vue'
import WorkPanel from './components/WorkPanel/index.vue'

defineOptions({ name: 'Dashboard' })

const userStore = useUserStore()
</script>

<template>
  <a-layout-content class="flex flex-col">
    <Statistics v-if="userStore.user && userStore.user.dashboard === 'statistics'" />
    <WorkPanel v-else />
  </a-layout-content>
</template>
