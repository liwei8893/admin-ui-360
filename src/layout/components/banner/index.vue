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
import { useAppStore, useUserStore } from '@/store'
import ChildrenBanner from '../components/children-banner.vue'
import MaOperation from '../ma-operation.vue'
import MaTags from '../ma-tags.vue'
import MaWorkerArea from '../ma-workerArea.vue'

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

<template>
  <a-layout class="layout h-full flex flex-col">
    <a-layout-header class="layout-banner-header operation-area h-50 flex justify-between">
      <div class="logo flex justify-between md:justify-center">
        <a-avatar class="ml-2 mt-1 md:ml-0" :size="40">
          <img src="/logo.svg" class="bg-white" alt="">
        </a-avatar>
        <span class="ml-2 mt-2.5 hidden text-xl md:block">HGYKAdmin</span>
      </div>
      <div class="layout-banner w-full flex justify-between">
        <ChildrenBanner v-model="userStore.routers" />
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
