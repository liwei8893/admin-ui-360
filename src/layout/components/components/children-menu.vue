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
  <a-layout-content class="sys-menus">
    <template v-for="menu in modelValue" :key="menu.id">
      <template v-if="!menu.meta.hidden">
        <a-menu-item
          v-if="!menu.children || menu.children.length === 0"
          :key="menu.name"
          @click="routerPush(menu)"
        >
          <template v-if="menu.meta.icon" #icon>
            <component :is="menu.meta.icon" :class="menu.meta.icon.indexOf('ma') > 0 ? 'icon' : ''" />
          </template>
          {{ $t(`menus.${menu.name}`).indexOf('.') > 0 ? menu.meta.title : $t(`menus.${menu.name}`) }}
        </a-menu-item>
        <a-sub-menu v-else :key="menu.name">
          <template v-if="menu.meta.icon" #icon>
            <component :is="menu.meta.icon" :class="menu.meta.icon.indexOf('ma') > 0 ? 'icon' : ''" />
          </template>
          <template #title>
            <div @click="routerPush(menu.path)">
              {{ $t(`menus.${menu.name}`).indexOf('.') > 0 ? menu.meta.title : $t(`menus.${menu.name}`) }}
            </div>
          </template>
          <template v-if="menu.children">
            <children-menu v-model="menu.children" />
          </template>
        </a-sub-menu>
      </template>
    </template>
  </a-layout-content>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTagStore } from '@/store'

defineProps({ modelValue: Array })

const emits = defineEmits(['go'])

const router = useRouter()
const tagStore = useTagStore()

const routerPush = (menu) => {
  if (menu.meta && menu.meta.type === 'L') {
    window.open(menu.path)
  }
  else {
    router.push(menu.path)
    tagStore.addTag({ name: menu.name, title: menu.meta.title, path: menu.path })
  }
}
</script>

<style>
.sys-menus .icon {
  width: 1em; height: 1em;
}
.arco-menu-selected .icon {
  fill: rgb(var(--primary-6));
}
</style>
