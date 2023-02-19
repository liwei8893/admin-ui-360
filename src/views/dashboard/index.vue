<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<template>
  <a-layout-content class="flex flex-col">
    <!--    <Statistics v-if="userStore.user && userStore.user.dashboard === 'statistics'" /> -->
    <!--        <WorkPanel v-else-if="userStore.user" /> -->
    <WorkPanel v-if="userStore.user" />
  </a-layout-content>
</template>

<script setup>
import WorkPanel from './components/work-panel.vue'
import { useUserStore } from '@/store'

const userStore = useUserStore()
</script>

<script>
export default { name: 'Dashboard' }
</script>
