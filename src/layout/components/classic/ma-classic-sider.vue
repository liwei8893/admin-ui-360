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
  <a-layout-sider
    class="layout-classic-sider hidden h-full flex-col lg:block"
    :style="`width: ${appStore.menuCollapse ? '48px' : `${appStore.menuWidth}px`};`"
  >
    <div class="logo flex justify-center">
      <a-avatar class="mt-1" :size="40">
        <img src="/logo.svg" class="bg-white" alt="">
      </a-avatar>
      <span v-if="!appStore.menuCollapse" class="ml-2 mt-2.5 text-xl">HGYKAdmin</span>
    </div>
    <MaMenu ref="MaMenuRef" height="calc(100% - 51px)" :class="`${appStore.menuCollapse ? 'ml-1.5' : ''};`" />
  </a-layout-sider>
</template>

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

<style>
.logo {
  height: 51px;
  border-bottom: 1px solid var(--color-border-1);
}
</style>
