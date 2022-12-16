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
  <div class="sider dark:border-blackgray-5 flex flex-col items-center bg-gray-800">
    <a-avatar class="mt-2" :size="40">
      <img src="/logo.svg" class="bg-white">
    </a-avatar>
    <ul class="parent-menu-container mt-1">
      <template v-for="(bigMenu, index) in userStore.routers" :key="index">
        <li :class="`${classStyle}`" @click="loadMenu(bigMenu, index)">
          <component :is="bigMenu.meta.icon" v-if="bigMenu.meta.icon" class="mt-1 text-xl" />
          <span class="mt-0.5" :style="appStore.language === 'en' ? 'font-size: 10px' : ''">{{
            $t(`menus.${bigMenu.name}`).indexOf('.') > 0 ? bigMenu.meta.title : $t(`menus.${bigMenu.name}`)
          }}</span>
        </li>
      </template>
    </ul>
  </div>
  <div v-show="showMenu" class="layout-menu flex flex-col shadow">
    <div v-show="!appStore.menuCollapse" class="menu-title flex items-center">
      {{ title }}
    </div>
    <a-layout-sider
      :style="`width: ${appStore.menuCollapse ? '50px' : `${appStore.menuWidth}px`};
        height: ${appStore.menuCollapse ? '100%' : 'calc(100% - 51px)'};`"
    >
      <MaMenu ref="MaMenuRef" :class="appStore.menuCollapse ? 'ml-0.5' : ''" />
    </a-layout-sider>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import MaMenu from '../ma-menu.vue'

import { useAppStore, useUserStore } from '@/store'

const route = useRoute()
const router = useRouter()

const MaMenuRef = ref(null)
const userStore = useUserStore()
const appStore = useAppStore()
const showMenu = ref(false)

const title = ref('')
const classStyle = ref(
  'flex flex-col parent-menu items-center rounded mt-1 text-gray-200 hover:bg-gray-700 dark:hover:text-gray-50 dark:hover:bg-blackgray-1',
)

const loadMenu = (bigMenu, index) => {
  if (bigMenu.meta.type === 'L') {
    window.open(bigMenu.path)
    return
  }
  if (bigMenu.children.length > 0) {
    MaMenuRef.value.loadChildMenu(bigMenu)
    showMenu.value = true
  }
  else {
    showMenu.value = false
    router.push(bigMenu.path)
  }
  title.value = MaMenuRef.value?.title
  document.querySelectorAll('.parent-menu').forEach((item, id) => {
    index !== id ? item.classList.remove('active') : item.classList.add('active')
  })
}

const initMenu = () => {
  let current
  if (route.matched[1]?.meta?.breadcrumb)
    current = route.matched[1].meta.breadcrumb[0].name
  else
    current = 'home'

  if (userStore.routers && userStore.routers.length > 0) {
    userStore.routers.forEach((item, index) => {
      if (item.name === current)
        loadMenu(item, index)
    })
  }
}

onMounted(() => {
  initMenu()
})

watch(
  () => route,
  () => {
    initMenu()
  },
  { deep: true },
)
</script>

<style>
.parent-menu-container {
  width: 62px;
}
.parent-menu {
  width: 62px;
  padding: 5px;
  height: 57px;
  cursor: pointer;
  font-size: 13px;
  fill: #fff;
  transition: all 0.2s;
}
.parent-menu.active {
  background: rgb(var(--primary-6));
  color: #fff;
}
:deep(.arco-menu-vertical .arco-menu-inner) {
  padding: 4px;
}
:deep(.arco-menu-vertical .arco-menu-item) {
  padding: 0px 9px;
  line-height: 36px;
}
</style>
