<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<script setup>
import MaBreadcrumb from '../ma-breadcrumb.vue'
import MaOperation from '../ma-operation.vue'
import MaTags from '../ma-tags.vue'
</script>

<template>
  <a-layout-header class="layout-classic-header flex flex-col operation-area">
    <div class="flex justify-between layout-classic-header-container">
      <MaBreadcrumb />
      <MaOperation />
    </div>
    <MaTags class="hidden lg:flex" />
  </a-layout-header>
</template>
