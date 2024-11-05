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
import { useAppStore } from '@/store'
import BannerLayout from './components/banner/index.vue'

import ClassicLayout from './components/classic/index.vue'
import ColumnsLayout from './components/columns/index.vue'
import MaButtonMenu from './components/ma-buttonMenu.vue'

const appStore = useAppStore()
const fontSize = computed(() => `${appStore.fontSize}px`)
</script>

<template>
  <a-layout-content class="main-container h-full">
    <ColumnsLayout v-if="appStore.layout === 'columns'" />
    <ClassicLayout v-if="appStore.layout === 'classic'" />
    <BannerLayout v-if="appStore.layout === 'banner'" />

    <MaButtonMenu />
  </a-layout-content>
</template>

<style>
.arco-btn-size-medium,
.arco-menu,
.arco-tabs-tab-title,
.arco-form-item-label,
.arco-table .arco-table-td,
.arco-link,
.arco-table .arco-table-th {
  font-size: v-bind(fontSize);
}
</style>
