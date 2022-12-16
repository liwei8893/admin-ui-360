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
    <a-menu
      ref="MaMenuRef" mode="horizontal" class="layout-banner-menu hidden lg:flex" :popup-max-height="360"
      :selected-keys="actives"
    >
      <template v-for="menu in modelValue" :key="menu.id">
        <template v-if="!menu.meta.hidden">
          <template v-if="!menu.children || menu.children.length === 0">
            <!-- 没有子菜单的进入 -->
            <a-menu-item :key="menu.name" @click="routerPush(menu)">
              <template v-if="menu.meta.icon" #icon>
                <component :is="menu.meta.icon" :class="menu.meta.icon.indexOf('ma') > 0 ? 'icon' : ''" />
              </template>
              {{ $t(`menus.${menu.name}`).indexOf('.') > 0 ? menu.meta.title : $t(`menus.${menu.name}`) }}
            </a-menu-item>
          </template>
          <!-- 有子菜单的进入 -->
          <template v-else>
            <SubMenu :menu-info="menu" />
          </template>
        </template>
      </template>
    </a-menu>
  </a-layout-content>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SubMenu from './sub-menu.vue'
import { useTagStore } from '@/store'
defineProps({ modelValue: Array })
const emits = defineEmits(['go'])
const router = useRouter()
const tagStore = useTagStore()
const route = useRoute()
const actives = ref([])
onMounted(() => {
  actives.value = [route.name]
})

watch(() => route, (v) => {
  actives.value = [v.name]
}, { deep: true })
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
      width: 1em;
      height: 1em;
    }

    .arco-menu-selected .icon {
      fill: rgb(var(--primary-6));
    }
  </style>
