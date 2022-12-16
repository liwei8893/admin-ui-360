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
  <a-layout class="layout flex h-full flex-col">
    <a-layout-header class="h-50 layout-banner-header operation-area flex justify-between">
      <div class="logo flex justify-between md:justify-center">
        <a-avatar class="mt-1 ml-2 md:ml-0" :size="40">
          <img src="/logo.svg" class="bg-white" alt="">
        </a-avatar>
        <span class="ml-2 mt-2.5 hidden text-xl md:block">HGYKAdmin</span>
      </div>
      <div class="layout-banner flex w-full justify-between">
        <ChildrenBanner v-model="userStore.routers" />
        <MaOperation />
      </div>
    </a-layout-header>
    <MaTags class="hidden lg:flex" />
    <MaWorkerArea />
  </a-layout>
</template>

<script setup>
import { useRoute } from 'vue-router'
import MaOperation from '../ma-operation.vue'
import MaWorkerArea from '../ma-workerArea.vue'
import MaTags from '../ma-tags.vue'
import ChildrenBanner from '../components/children-banner.vue'
import { useAppStore, useUserStore } from '@/store'

const route = useRoute()

const MaMenuRef = ref(null)
const userStore = useUserStore()
const appStore = useAppStore()
const actives = ref([])

onMounted(() => {
  actives.value = [route.name]
})

watch(() => route, (v) => {
  actives.value = [v.name]
}, { deep: true })
</script>

<style scoped lang="less">
.tags {
  margin-top: -1px;
}
:deep(.arco-menu-collapse-button) {
  right: 10px;
}
:deep(.layout-banner .arco-menu-horizontal .arco-menu-inner) {
  align-items: none;
  padding: 8px 10px;
  overflow-y: hidden;
}
:deep(.sys-menus .arco-menu-icon svg) {
  display: inline;
  vertical-align: none;
  margin-bottom: 1px;
}
:deep(.sys-menus .arco-menu-icon .icon) {
  padding-bottom: 1px;
}
</style>
