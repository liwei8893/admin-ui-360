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
  <a-layout class="layout flex h-full justify-between">
    <MaClassicSider />

    <a-layout-content class="flex flex-col">
      <MaClassicHeader />
      <MaWorkerArea />
    </a-layout-content>
  </a-layout>
</template>

<script setup>
import MaWorkerArea from '../ma-workerArea.vue'
import MaClassicSider from './ma-classic-sider.vue'
import MaClassicHeader from './ma-classic-header.vue'
</script>
