<script setup>
import { useUserStore } from '@/store'
import ChildrenMenu from './components/children-menu.vue'

const userStore = useUserStore()
const popupVisible = ref(false)
</script>

<template>
  <div class="button-menu block lg:hidden">
    <a-trigger
      v-model:popup-visible="popupVisible"
      :trigger="['click']"
      click-to-close
      position="top"
    >
      <div :class="`button-trigger ${popupVisible ? 'button-trigger-active' : ''}`">
        <icon-close v-if="popupVisible" />
        <icon-menu v-else />
      </div>
      <template #content>
        <a-menu mode="popButton" show-collapse-button :popup-max-height="360">
          <ChildrenMenu v-model="userStore.routers" />
        </a-menu>
      </template>
    </a-trigger>
  </div>
</template>

<style scoped>

</style>
