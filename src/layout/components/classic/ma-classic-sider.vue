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
import MaMenu from '../ma-menu.vue'
import { useAppStore, useUserStore } from '@/store'

const MaMenuRef = ref(null)
const userStore = useUserStore()
const appStore = useAppStore()

onMounted(() => {
  setTimeout((_) => {
    MaMenuRef.value.menus = userStore.routers
  }, 50)
})
</script>

<template>
  <a-layout-sider
    class="layout-classic-sider h-full flex flex-col hidden lg:block"
    :style="`width: ${appStore.menuCollapse ? '48px' : `${appStore.menuWidth}px`};`"
  >
    <div class="flex justify-center logo">
      <a-avatar class="mt-1" :size="40">
        <img src="/logo.svg" class="bg-white">
      </a-avatar>
      <span v-if="!appStore.menuCollapse" class="ml-2 text-xl mt-2.5">HGYKAdmin</span>
    </div>
    <MaMenu ref="MaMenuRef" height="calc(100% - 51px)" :class="`${appStore.menuCollapse ? 'ml-1.5' : ''};`" />
  </a-layout-sider>
</template>

<style>
.logo {
  height: 51px;
  border-bottom: 1px solid var(--color-border-1);
}
</style>
