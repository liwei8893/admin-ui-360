<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

import ChildrenMenu from './components/children-menu.vue'

import { useAppStore, useUserStore } from '@/store'
const props = defineProps({
  height: { type: String, default: '100%' },
})
const router = useRouter()
const route = useRoute()
const { t } = useI18n()

const appStore = useAppStore()
const userStore = useUserStore()

const menus = ref([])
const actives = ref([])
const openKeys = ref([])
const title = ref('')

const findTopMenuName = () => {
  if (route.matched[1] && route.matched[1].meta && !route.matched[1].meta.breadcrumb) {
    openKeys.value = []
    route.matched.forEach(() => {
      if (route.matched[0].name === 'layout')
        openKeys.value.push('home')
    })
  }
  else {
    openKeys.value = []
    if (route.matched[1] && route.matched[1].meta) {
      route.matched[1].meta.breadcrumb.forEach((item) => {
        openKeys.value.push(item.name)
      })
    }
  }
}

onMounted(() => {
  actives.value = [route.name]
  findTopMenuName()
})

watch(() => route, (v) => {
  actives.value = [v.name]
  findTopMenuName()
}, { deep: true })

const loadChildMenu = (obj) => {
  if (obj.children && obj.children.length > 0) {
    menus.value = obj.children
    title.value = t(`menus.${obj.name}`).indexOf('.') > 0 ? obj.meta.title : t(`menus.${obj.name}`)
  }
}

const onCollapse = (val) => {
  appStore.toggleMenu(val)
}

defineExpose({ loadChildMenu, title, actives, menus, openKeys, findTopMenuName })
</script>

<template>
  <a-menu
    v-model:open-keys="openKeys"
    v-model:selected-keys="actives"
    class="ma-menu"
    :style="{ width: `${appStore.menuWidth}px`, height: props.height }"
    breakpoint="md"
    :accordion="true"
    :collapsed-width="45"
    show-collapse-button
    :collapsed="appStore.menuCollapse"
    :popup-max-height="360"
    auto-scroll-into-view
    @collapse="onCollapse"
  >
    <ChildrenMenu v-model="menus" />
  </a-menu>
</template>

<style scoped>
:deep(.arco-menu-vertical .arco-menu-inner) {
  padding: 0;
}
:deep(.arco-menu-collapse-button) {
  right: 8px; bottom: 8px;
}
:deep(.arco-menu-inner ::-webkit-scrollbar-thumb) {
  border: 4px solid transparent;
  background-clip: padding-box;
  border-radius: 7px;
  background-color: var(--color-text-4)
}
</style>
