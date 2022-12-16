<template>
  <div v-show="$route.meta.type === 'I'" class="h-full w-full">
    <iframe
      v-for="item in iframeStore.iframes"
      v-show="item.meta.url === $route.meta.url"
      :key="item.name"
      :src="item.meta.url"
      frameborder="0"
      class="h-full w-full"
    />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useIframeStore } from '@/store'

const iframeStore = useIframeStore()
const route = useRoute()

const pushRoute = (r) => {
  if (r.meta.type === 'I')
    iframeStore.addIframe(r)
}

watch(
  () => route,
  (value) => {
    pushRoute(value)
  },
  { deep: true },
)

pushRoute(route)
</script>
