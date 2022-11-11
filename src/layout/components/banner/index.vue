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
import { useRoute } from 'vue-router'
import MaOperation from '../ma-operation.vue'
import MaWorkerArea from '../ma-workerArea.vue'
import MaTags from '../ma-tags.vue'
import ChildrenMenu from '../components/children-menu.vue'
import { useAppStore, useUserStore } from '@/store'

const route = useRoute()

const MaMenuRef = ref(null)
const userStore = useUserStore()
const appStore = useAppStore()
const actives = ref([])

onMounted(() => {
  actives.value = [route.name]
})

watch(
  () => route,
  (v) => {
    actives.value = [v.name]
  },
  { deep: true },
)
</script>

<template>
  <a-layout class="layout flex flex-col h-full">
    <a-layout-header class="flex justify-between h-50 layout-banner-header operation-area">
      <div class="flex justify-between md:justify-center logo">
        <a-avatar class="mt-1 ml-2 md:ml-0" :size="40">
          <img src="/logo.svg" class="bg-white">
        </a-avatar>
        <span class="ml-2 text-xl mt-2.5 hidden md:block">HGYKAdmin</span>
      </div>
      <div class="flex justify-between w-full layout-banner">
        <a-menu
          ref="MaMenuRef"
          mode="horizontal"
          class="layout-banner-menu hidden lg:flex"
          :popup-max-height="360"
          :selected-keys="actives"
        >
          <ChildrenMenu v-model="userStore.routers" />
        </a-menu>
        <MaOperation />
      </div>
    </a-layout-header>
    <MaTags class="hidden lg:flex" />
    <MaWorkerArea />
  </a-layout>
</template>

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
