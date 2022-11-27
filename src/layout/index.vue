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
  <a-layout-content class="h-full main-container">
    <ColumnsLayout v-if="appStore.layout === 'columns'" />
    <ClassicLayout v-if="appStore.layout === 'classic'" />
    <BannerLayout v-if="appStore.layout === 'banner'" />

    <MaButtonMenu />
  </a-layout-content>
</template>

<script setup lang="ts">
import BannerLayout from './components/banner/index.vue'
import ClassicLayout from './components/classic/index.vue'

import ColumnsLayout from './components/columns/index.vue'
import MaButtonMenu from './components/ma-buttonMenu.vue'
import { useAppStore, useUserStore } from '@/store'

const appStore = useAppStore()
const userStore = useUserStore()
</script>

<style lang="less" scoped>
</style>
