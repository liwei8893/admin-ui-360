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
  <StWelcome />
  <!--  <st-count /> -->
  <StLoginChart />

  <div class="block lg:flex">
    <StAnnounced />
    <!--    <st-mineadmin /> -->
  </div>
</template>

<script setup>
import StWelcome from './components/st-welcome.vue'
import StLoginChart from './components/st-loginChart.vue'
import StAnnounced from './components/st-announced.vue'
</script>
